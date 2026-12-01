"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.cancelJoinRequest = exports.rejectJoinRequest = exports.acceptJoinRequest = exports.getMyJoinRequests = exports.getProjectJoinRequests = exports.createJoinRequest = void 0;
const catchAsync_utils_1 = require("../utils/catchAsync.utils");
const appError_utils_1 = __importDefault(require("../utils/appError.utils"));
const projectmodel_1 = __importDefault(require("../model/projectmodel"));
const enumtypes_1 = require("../types/enumtypes");
const teammodel_1 = __importDefault(require("../model/teammodel"));
const joinRequestmodel_1 = __importDefault(require("../model/joinRequestmodel"));
const sendResponse_utils_1 = require("../utils/sendResponse.utils");
//* createJoinRequest
exports.createJoinRequest = (0, catchAsync_utils_1.catchAsync)(async (req, res, next) => {
    const { message } = req.body;
    const { projectId } = req.params;
    const projectData = await projectmodel_1.default.findOne({ _id: projectId });
    if (!projectData) {
        throw new appError_utils_1.default("Provided ProjectId doesnot exist", 404);
    }
    const requester = req.user._id;
    if (projectData.owner.toString() === requester.toString()) {
        throw new appError_utils_1.default("You cannot send a join request to your own project", 400);
    }
    if (projectData.status === enumtypes_1.ProjectStatus.COMPLETED) {
        throw new appError_utils_1.default("Project is already completed", 400);
    }
    const teamData = await teammodel_1.default.findOne({ project: projectId });
    if (!teamData) {
        throw new appError_utils_1.default("Team not found for this project", 404);
    }
    if (!teamData.is_active) {
        throw new appError_utils_1.default("This team is inactive", 400);
    }
    const isMember = teamData.members.some((member) => member.toString() === requester.toString());
    if (isMember) {
        throw new appError_utils_1.default("You are already a team member", 400);
    }
    const existingRequest = await joinRequestmodel_1.default.findOne({
        project: projectId,
        requester,
        status: enumtypes_1.RequestStatus.PENDING,
    });
    if (existingRequest) {
        throw new appError_utils_1.default("You have already requested to join team", 409);
    }
    const newJoinRequest = new joinRequestmodel_1.default({
        project: projectId,
        requester,
        message,
    });
    await newJoinRequest.save();
    (0, sendResponse_utils_1.sendResponse)(res, {
        message: "Join Request created successfully",
        statusCode: 201,
        data: newJoinRequest,
    });
});
//* getProjectJoinRequests
exports.getProjectJoinRequests = (0, catchAsync_utils_1.catchAsync)(async (req, res, next) => {
    const { projectId } = req.params;
    const projectData = await projectmodel_1.default.findOne({ _id: projectId });
    if (!projectData) {
        throw new appError_utils_1.default("Provided ProjectId doesnot exist", 404);
    }
    if (projectData.owner.toString() !== req.user._id.toString()) {
        throw new appError_utils_1.default("The project isn't owned by the logged-in user", 403);
    }
    const joinRequests = await joinRequestmodel_1.default.find({ project: projectId })
        .populate("requester", "full_name profile_image skills bio github")
        .sort({ createdAt: -1 });
    (0, sendResponse_utils_1.sendResponse)(res, {
        message: "Project Join Requests fetched successfully",
        statusCode: 200,
        data: joinRequests,
    });
});
//* getMyJoinRequests
exports.getMyJoinRequests = (0, catchAsync_utils_1.catchAsync)(async (req, res, next) => {
    const requester = req.user._id;
    const joinRequests = await joinRequestmodel_1.default.find({ requester })
        .populate("project", "title category cover_image status owner")
        .sort({ createdAt: -1 });
    (0, sendResponse_utils_1.sendResponse)(res, {
        message: "Your join requests fetched successfully",
        statusCode: 200,
        data: joinRequests,
    });
});
//* acceptJoinRequest
exports.acceptJoinRequest = (0, catchAsync_utils_1.catchAsync)(async (req, res, next) => {
    const { id } = req.params;
    const joinRequest = await joinRequestmodel_1.default.findOne({ _id: id });
    if (!joinRequest) {
        throw new appError_utils_1.default("Join request not found", 404);
    }
    const projectData = await projectmodel_1.default.findOne({ _id: joinRequest.project });
    if (!projectData) {
        throw new appError_utils_1.default("Project not found", 404);
    }
    if (projectData.owner.toString() !== req.user._id.toString()) {
        throw new appError_utils_1.default("You are not authorized to accept this request", 403);
    }
    if (joinRequest.status !== enumtypes_1.RequestStatus.PENDING) {
        throw new appError_utils_1.default("This join request is no longer pending", 400);
    }
    const teamData = await teammodel_1.default.findOne({ project: joinRequest.project });
    if (!teamData) {
        throw new appError_utils_1.default("Team not found for this project", 404);
    }
    if (!teamData.is_active) {
        throw new appError_utils_1.default("This team is inactive", 400);
    }
    const isMember = teamData.members.some((member) => member.toString() === joinRequest.requester.toString());
    if (isMember) {
        throw new appError_utils_1.default("Requester is already in team", 400);
    }
    if (teamData.members.length >= teamData.max_members) {
        throw new appError_utils_1.default("Team has reached its maximum member limit", 400);
    }
    teamData.members.push(joinRequest.requester);
    await teamData.save();
    joinRequest.status = enumtypes_1.RequestStatus.ACCEPTED;
    joinRequest.respondedAt = new Date();
    joinRequest.respondedBy = req.user._id;
    await joinRequest.save();
    (0, sendResponse_utils_1.sendResponse)(res, {
        message: "Join request accepted successfully",
        statusCode: 200,
        data: joinRequest,
    });
});
//* rejectJoinRequest
exports.rejectJoinRequest = (0, catchAsync_utils_1.catchAsync)(async (req, res, next) => {
    const { id } = req.params;
    const joinRequest = await joinRequestmodel_1.default.findOne({ _id: id });
    if (!joinRequest) {
        throw new appError_utils_1.default("Join Request not found", 404);
    }
    const projectData = await projectmodel_1.default.findOne({
        _id: joinRequest.project,
    });
    if (!projectData) {
        throw new appError_utils_1.default("Project not found", 404);
    }
    if (projectData.owner.toString() !== req.user._id.toString()) {
        throw new appError_utils_1.default("You are not authorized to reject this request", 403);
    }
    if (joinRequest.status !== enumtypes_1.RequestStatus.PENDING) {
        throw new appError_utils_1.default("This join request is no longer pending", 400);
    }
    joinRequest.status = enumtypes_1.RequestStatus.REJECTED;
    joinRequest.respondedAt = new Date();
    joinRequest.respondedBy = req.user._id;
    await joinRequest.save();
    (0, sendResponse_utils_1.sendResponse)(res, {
        message: "Join request rejected successfully",
        statusCode: 200,
        data: joinRequest,
    });
});
//* cancelJoinRequest
exports.cancelJoinRequest = (0, catchAsync_utils_1.catchAsync)(async (req, res, next) => {
    const { id } = req.params;
    const joinRequest = await joinRequestmodel_1.default.findOne({ _id: id });
    if (!joinRequest) {
        throw new appError_utils_1.default("Join Request not found", 404);
    }
    if (joinRequest.requester.toString() !== req.user._id.toString()) {
        throw new appError_utils_1.default("You are not authorized to cancel this join request", 403);
    }
    if (joinRequest.status !== enumtypes_1.RequestStatus.PENDING) {
        throw new appError_utils_1.default("This join request is no longer pending", 400);
    }
    joinRequest.status = enumtypes_1.RequestStatus.CANCELLED;
    joinRequest.respondedAt = new Date();
    joinRequest.respondedBy = req.user._id;
    await joinRequest.save();
    (0, sendResponse_utils_1.sendResponse)(res, {
        statusCode: 200,
        message: "Join request cancelled successfully",
        data: joinRequest,
    });
});
