"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.LeaveTeam = exports.removeTeamMember = exports.updateTeam = exports.getMyTeams = exports.getTeambyProject = void 0;
const catchAsync_utils_1 = require("../utils/catchAsync.utils");
const teammodel_1 = __importDefault(require("../model/teammodel"));
const appError_utils_1 = __importDefault(require("../utils/appError.utils"));
const sendResponse_utils_1 = require("../utils/sendResponse.utils");
//* Get Team by Project
exports.getTeambyProject = (0, catchAsync_utils_1.catchAsync)(async (req, res, next) => {
    const { projectId } = req.params;
    const teamData = await teammodel_1.default.findOne({ project: projectId })
        .populate("project", "title description category status cover_image")
        .populate("leader", "full_name profile_image skills bio")
        .populate("members", "full_name profile_image skills bio");
    if (!teamData) {
        throw new appError_utils_1.default("Team not found for this project", 404);
    }
    (0, sendResponse_utils_1.sendResponse)(res, {
        message: "Team fetched successfully",
        statusCode: 200,
        data: teamData,
    });
});
//* Get My Teams
exports.getMyTeams = (0, catchAsync_utils_1.catchAsync)(async (req, res, next) => {
    const members = req.user._id;
    const teamData = await teammodel_1.default.find({ members })
        .populate("project", "title description category status cover_image visibility")
        .populate("leader", "full_name profile_image skills bio")
        .populate("members", "full_name profile_image skills bio")
        .sort({ updatedAt: -1 });
    (0, sendResponse_utils_1.sendResponse)(res, {
        message: "Your teams fetched successfully",
        statusCode: 200,
        data: teamData,
    });
});
//* Update Team
exports.updateTeam = (0, catchAsync_utils_1.catchAsync)(async (req, res, next) => {
    const { id } = req.params;
    const { name, max_members } = req.body;
    const teamData = await teammodel_1.default.findOne({ _id: id });
    if (!teamData) {
        throw new appError_utils_1.default("Team doesnot exist", 404);
    }
    if (teamData.leader.toString() !== req.user._id.toString()) {
        throw new appError_utils_1.default("You are not authorized to update the team", 400);
    }
    if (name === undefined && max_members === undefined) {
        throw new appError_utils_1.default("Please provide at least one field to update", 400);
    }
    if (max_members !== undefined && max_members < teamData.members.length) {
        throw new appError_utils_1.default(`Maximum members cannot be less than current team size (${teamData.members.length})`, 400);
    }
    if (name !== undefined) {
        teamData.name = name;
    }
    if (max_members !== undefined) {
        teamData.max_members = max_members;
    }
    await teamData.save();
    (0, sendResponse_utils_1.sendResponse)(res, {
        message: "Team updated successfully",
        statusCode: 200,
        data: teamData,
    });
});
//* Remove Team Member
//* removeTeamMember
exports.removeTeamMember = (0, catchAsync_utils_1.catchAsync)(async (req, res, next) => {
    const { id } = req.params;
    const { memberId } = req.body;
    const teamData = await teammodel_1.default.findOne({ _id: id });
    if (!teamData) {
        throw new appError_utils_1.default("Team does not exist", 404);
    }
    if (teamData.leader.toString() !== req.user._id.toString()) {
        throw new appError_utils_1.default("You are not authorized to remove team members", 403);
    }
    if (teamData.leader.toString() === memberId) {
        throw new appError_utils_1.default("Team leader cannot be removed", 400);
    }
    const isMember = teamData.members.some((member) => member.toString() === memberId);
    if (!isMember) {
        throw new appError_utils_1.default("This user is not a member of the team", 404);
    }
    teamData.members = teamData.members.filter((member) => member.toString() !== memberId);
    await teamData.save();
    (0, sendResponse_utils_1.sendResponse)(res, {
        message: "Team member removed successfully",
        statusCode: 200,
        data: teamData,
    });
});
//* Leave Team
exports.LeaveTeam = (0, catchAsync_utils_1.catchAsync)(async (req, res, next) => {
    const { id } = req.params;
    const teamData = await teammodel_1.default.findOne({ _id: id });
    if (!teamData) {
        throw new appError_utils_1.default("Team doesnot exist", 404);
    }
    if (teamData.leader.toString() === req.user._id.toString()) {
        throw new appError_utils_1.default("Leader cannot leave the team", 400);
    }
    const isMember = teamData.members.some((member) => member.toString() === req.user._id.toString());
    if (!isMember) {
        throw new appError_utils_1.default("You are not a member of this team", 404);
    }
    teamData.members = teamData.members.filter((member) => member.toString() !== req.user._id.toString());
    await teamData.save();
    (0, sendResponse_utils_1.sendResponse)(res, {
        message: "You have successfully left the team",
        statusCode: 200,
        data: teamData,
    });
});
