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
//* Remove Team Member
//* Leave Team
