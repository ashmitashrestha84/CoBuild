import { NextFunction, Request, Response } from "express";
import { catchAsync } from "../utils/catchAsync.utils";
import Team from "../model/teammodel";
import appError from "../utils/appError.utils";
import { sendResponse } from "../utils/sendResponse.utils";

//* Get Team by Project
export const getTeambyProject = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const { projectId } = req.params;
    const teamData = await Team.findOne({ project: projectId })
      .populate("project", "title description category status cover_image")
      .populate("leader", "full_name profile_image skills bio")
      .populate("members", "full_name profile_image skills bio");
    if (!teamData) {
      throw new appError("Team not found for this project", 404);
    }
    sendResponse(res, {
      message: "Team fetched successfully",
      statusCode: 200,
      data: teamData,
    });
  },
);

//* Get My Teams
export const getMyTeams = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const members = req.user._id;
    const teamData = await Team.find({ members })
      .populate(
        "project",
        "title description category status cover_image visibility",
      )
      .populate("leader", "full_name profile_image skills bio")
      .populate("members", "full_name profile_image skills bio")
      .sort({ updatedAt: -1 });
    sendResponse(res, {
      message: "Your teams fetched successfully",
      statusCode: 200,
      data: teamData,
    });
  },
);

//* Update Team
export const updateTeam = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const { id } = req.params;
    const { name, max_members } = req.body;
    const teamData = await Team.findOne({ _id: id });
    if (!teamData) {
      throw new appError("Team doesnot exist", 404);
    }
    if (teamData.leader.toString() !== req.user._id.toString()) {
      throw new appError("You are not authorized to update the team", 400);
    }
    if (name === undefined && max_members === undefined) {
      throw new appError("Please provide at least one field to update", 400);
    }
    if (max_members !== undefined && max_members < teamData.members.length) {
      throw new appError(
        `Maximum members cannot be less than current team size (${teamData.members.length})`,
        400,
      );
    }
    if (name !== undefined) {
      teamData.name = name;
    }

    if (max_members !== undefined) {
      teamData.max_members = max_members;
    }
    await teamData.save();
    sendResponse(res, {
      message: "Team updated successfully",
      statusCode: 200,
      data: teamData,
    });
  },
);

//* Remove Team Member
//* removeTeamMember
export const removeTeamMember = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const { id } = req.params;
    const { memberId } = req.body;

    const teamData = await Team.findOne({ _id: id });
    if (!teamData) {
      throw new appError("Team does not exist", 404);
    }

    if (teamData.leader.toString() !== req.user._id.toString()) {
      throw new appError("You are not authorized to remove team members", 403);
    }
    if (teamData.leader.toString() === memberId) {
      throw new appError("Team leader cannot be removed", 400);
    }

    const isMember = teamData.members.some(
      (member) => member.toString() === memberId,
    );

    if (!isMember) {
      throw new appError("This user is not a member of the team", 404);
    }

    teamData.members = teamData.members.filter(
      (member) => member.toString() !== memberId,
    );

    await teamData.save();

    sendResponse(res, {
      message: "Team member removed successfully",
      statusCode: 200,
      data: teamData,
    });
  },
);

//* Leave Team
export const LeaveTeam = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const { id } = req.params;
    const teamData = await Team.findOne({ _id: id });
    if (!teamData) {
      throw new appError("Team doesnot exist", 404);
    }
    if (teamData.leader.toString() === req.user._id.toString()) {
      throw new appError("Leader cannot leave the team", 400);
    }
    const isMember = teamData.members.some(
      (member) => member.toString() === req.user._id.toString(),
    );
    if (!isMember) {
      throw new appError("You are not a member of this team", 404);
    }
    teamData.members = teamData.members.filter(
      (member) => member.toString() !== req.user._id.toString(),
    );

    await teamData.save();

    sendResponse(res, {
      message: "You have successfully left the team",
      statusCode: 200,
      data: teamData,
    });
  },
);
