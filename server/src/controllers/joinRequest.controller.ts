import { NextFunction, Request, Response } from "express";
import { catchAsync } from "../utils/catchAsync.utils";
import appError from "../utils/appError.utils";
import Project from "../model/projectmodel";
import { ProjectStatus, RequestStatus } from "../types/enumtypes";
import Team from "../model/teammodel";
import JoinRequest from "../model/joinRequestmodel";
import { sendResponse } from "../utils/sendResponse.utils";

//* createJoinRequest
export const createJoinRequest = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const { message } = req.body;
    const { projectId } = req.params;

    const projectData = await Project.findOne({ _id: projectId });
    if (!projectData) {
      throw new appError("Provided ProjectId doesnot exist", 404);
    }

    const requester = req.user._id;

    if (projectData.owner.toString() === requester.toString()) {
      throw new appError(
        "You cannot send a join request to your own project",
        400,
      );
    }

    if (projectData.status === ProjectStatus.COMPLETED) {
      throw new appError("Project is already completed", 400);
    }

    const teamData = await Team.findOne({ project: projectId });
    if (!teamData) {
      throw new appError("Team not found for this project", 404);
    }

    if (!teamData.is_active) {
      throw new appError("This team is inactive", 400);
    }

    const isMember = teamData.members.some(
      (member) => member.toString() === requester.toString(),
    );

    if (isMember) {
      throw new appError("You are already a team member", 400);
    }

    const existingRequest = await JoinRequest.findOne({
      project: projectId,
      requester,
      status: RequestStatus.PENDING,
    });

    if (existingRequest) {
      throw new appError("You have already requested to join team", 409);
    }

    const newJoinRequest = new JoinRequest({
      project: projectId,
      requester,
      message,
    });

    await newJoinRequest.save();

    sendResponse(res, {
      message: "Join Request created successfully",
      statusCode: 201,
      data: newJoinRequest,
    });
  },
);

//* getProjectJoinRequests
export const getProjectJoinRequests = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const { projectId } = req.params;

    const projectData = await Project.findOne({ _id: projectId });
    if (!projectData) {
      throw new appError("Provided ProjectId doesnot exist", 404);
    }

    const owner = req.user._id;

    if (owner.toString() !== projectData.owner.toString()) {
      throw new appError("The project isn't owned by the logged-in user", 403);
    }

    const joinRequest = await JoinRequest.find({ project: projectId })
      .populate("requester", "full_name profile_image skills bio github")
      .sort({ createdAt: -1 });

    sendResponse(res, {
      message: "Project Join Requests fetched successfully",
      statusCode: 200,
      data: joinRequest,
    });
  },
);

//* getMyJoinRequests
export const getMyJoinRequests = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const requester = req.user._id;

    const joinRequests = await JoinRequest.find({ requester })
      .populate("project", "title category cover_image status owner")
      .sort({ createdAt: -1 });

    sendResponse(res, {
      message: "Your join requests fetched successfully",
      statusCode: 200,
      data: joinRequests,
    });
  },
);

//* acceptJoinRequest
export const acceptJoinRequest = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const { id } = req.params;

    const joinRequest = await JoinRequest.findOne({ _id: id });
    if (!joinRequest) {
      throw new appError("Join request not found", 404);
    }

    const projectData = await Project.findOne({ _id: joinRequest.project });
    if (!projectData) {
      throw new appError("Project not found", 404);
    }

    if (projectData.owner.toString() !== req.user._id.toString()) {
      throw new appError("You are not authorized to accept this request", 403);
    }

    if (joinRequest.status !== RequestStatus.PENDING) {
      throw new appError("This join request is no longer pending", 400);
    }

    const teamData = await Team.findOne({ project: joinRequest.project });
    if (!teamData) {
      throw new appError("Team not found for this project", 404);
    }

    if (!teamData.is_active) {
      throw new appError("This team is inactive", 400);
    }

    const isMember = teamData.members.some(
      (member) => member.toString() === joinRequest.requester.toString(),
    );

    if (isMember) {
      throw new appError("Requester is already in team", 400);
    }

    if (teamData.members.length >= teamData.max_members) {
      throw new appError("Team has reached its maximum member limit", 400);
    }

    teamData.members.push(joinRequest.requester);
    await teamData.save();

    joinRequest.status = RequestStatus.ACCEPTED;
    joinRequest.respondedAt = new Date();
    joinRequest.respondedBy = req.user._id;

    await joinRequest.save();

    sendResponse(res, {
      message: "Join request accepted successfully",
      statusCode: 200,
      data: joinRequest,
    });
  },
);

//* rejectJoinRequest
export const rejectJoinRequest = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const { id } = req.params;

    const joinRequest = await JoinRequest.findOne({ _id: id });
    if (!joinRequest) {
      throw new appError("Join Request not found", 404);
    }

    const projectData = await Project.findOne({
      _id: joinRequest.project,
    });

    if (!projectData) {
      throw new appError("Project not found", 404);
    }

    if (projectData.owner.toString() !== req.user._id.toString()) {
      throw new appError("You are not authorized to reject this request", 403);
    }

    if (joinRequest.status !== RequestStatus.PENDING) {
      throw new appError("This join request is no longer pending", 400);
    }

    joinRequest.status = RequestStatus.REJECTED;
    joinRequest.respondedAt = new Date();
    joinRequest.respondedBy = req.user._id;

    await joinRequest.save();

    sendResponse(res, {
      message: "Join request rejected successfully",
      statusCode: 200,
      data: joinRequest,
    });
  },
);

//* cancelJoinRequest
export const cancelJoinRequest = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const { id } = req.params;

    const joinRequest = await JoinRequest.findOne({ _id: id });
    if (!joinRequest) {
      throw new appError("Join Request not found", 404);
    }

    if (joinRequest.requester.toString() !== req.user._id.toString()) {
      throw new appError(
        "You are not authorized to cancel this join request",
        403,
      );
    }

    if (joinRequest.status !== RequestStatus.PENDING) {
      throw new appError("This join request is no longer pending", 400);
    }

    joinRequest.status = RequestStatus.CANCELLED;
    joinRequest.respondedAt = new Date();
    joinRequest.respondedBy = req.user._id;

    await joinRequest.save();

    sendResponse(res, {
      statusCode: 200,
      message: "Join request cancelled successfully",
      data: joinRequest,
    });
  },
);
