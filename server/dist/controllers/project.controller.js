"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.searchProjects = exports.deleteProject = exports.updateProjectCoverImage = exports.updateProject = exports.getmyProject = exports.getProjectById = exports.getAllProject = exports.createProject = void 0;
const catchAsync_utils_1 = require("../utils/catchAsync.utils");
const projectmodel_1 = __importDefault(require("../model/projectmodel"));
const cloudinary_utils_1 = require("../utils/cloudinary.utils");
const sendResponse_utils_1 = require("../utils/sendResponse.utils");
const appError_utils_1 = __importDefault(require("../utils/appError.utils"));
const enumtypes_1 = require("../types/enumtypes");
const teammodel_1 = __importDefault(require("../model/teammodel"));
const uploadFolder = "/cover-image";
//* Create Project
exports.createProject = (0, catchAsync_utils_1.catchAsync)(async (req, res, next) => {
    const { title, description, category, tech_stack, status, visibility, required_skills, github_url, demo_url, } = req.body;
    const file = req.file;
    const project = new projectmodel_1.default({
        title,
        description,
        category,
        tech_stack,
        owner: req.user._id,
        status,
        visibility,
        required_skills,
        github_url,
        demo_url,
    });
    if (file) {
        const { path, public_id } = await (0, cloudinary_utils_1.upload)(file, uploadFolder);
        project.cover_image = {
            path,
            public_id,
        };
    }
    await project.save();
    const team = new teammodel_1.default({
        name: title,
        project: project._id,
        leader: req.user._id,
        members: [req.user._id],
    });
    await team.save();
    (0, sendResponse_utils_1.sendResponse)(res, {
        message: "Project created successfully",
        statusCode: 201,
        data: project,
    });
});
//* Get All Projects
exports.getAllProject = (0, catchAsync_utils_1.catchAsync)(async (req, res, next) => {
    const projects = await projectmodel_1.default.find({
        visibility: enumtypes_1.ProjectVisibility.PUBLIC,
    });
    if (projects.length === 0) {
        throw new appError_utils_1.default("No projects found", 404);
    }
    (0, sendResponse_utils_1.sendResponse)(res, {
        message: "Projects fetched successfully",
        statusCode: 200,
        data: projects,
    });
});
//* Get Project by ID
exports.getProjectById = (0, catchAsync_utils_1.catchAsync)(async (req, res, next) => {
    const { id } = req.params;
    const project = await projectmodel_1.default.findOne({ _id: id });
    if (!project) {
        throw new appError_utils_1.default("No project found", 404);
    }
    (0, sendResponse_utils_1.sendResponse)(res, {
        message: "Project fetched successfully",
        statusCode: 200,
        data: project,
    });
});
//* Get My Projects
exports.getmyProject = (0, catchAsync_utils_1.catchAsync)(async (req, res, next) => {
    const project = await projectmodel_1.default.find({ owner: req.user._id });
    if (project.length === 0) {
        throw new appError_utils_1.default("You have not created any projects yet", 404);
    }
    (0, sendResponse_utils_1.sendResponse)(res, {
        message: "Project fetched successfully",
        statusCode: 200,
        data: project,
    });
});
//* Update Project
exports.updateProject = (0, catchAsync_utils_1.catchAsync)(async (req, res, next) => {
    const { title, description, category, tech_stack, status, visibility, required_skills, github_url, demo_url, } = req.body;
    const { id } = req.params;
    const project = await projectmodel_1.default.findOne({ _id: id, owner: req.user._id });
    if (!project) {
        throw new appError_utils_1.default("Project not found or you are not the owner", 404);
    }
    if (title !== undefined)
        project.title = title;
    if (description !== undefined)
        project.description = description;
    if (category !== undefined)
        project.category = category;
    if (tech_stack !== undefined)
        project.tech_stack = tech_stack;
    if (status !== undefined)
        project.status = status;
    if (visibility !== undefined)
        project.visibility = visibility;
    if (required_skills !== undefined)
        project.required_skills = required_skills;
    if (github_url !== undefined)
        project.github_url = github_url;
    if (demo_url !== undefined)
        project.demo_url = demo_url;
    await project.save();
    (0, sendResponse_utils_1.sendResponse)(res, {
        message: "Project updated successfully",
        statusCode: 200,
        data: project,
    });
});
//* update cover-image
exports.updateProjectCoverImage = (0, catchAsync_utils_1.catchAsync)(async (req, res, next) => {
    const file = req.file;
    const { id } = req.params;
    if (!file) {
        throw new appError_utils_1.default("cover_image is required", 400);
    }
    const project = await projectmodel_1.default.findOne({
        _id: id,
        owner: req.user._id,
    });
    if (!project) {
        throw new appError_utils_1.default("Project not found or you are not the owner", 404);
    }
    const oldPublicId = project.cover_image?.public_id;
    const { path, public_id } = await (0, cloudinary_utils_1.upload)(file, uploadFolder);
    project.cover_image = {
        path,
        public_id,
    };
    await project.save();
    if (oldPublicId) {
        await (0, cloudinary_utils_1.deleteFile)(oldPublicId);
    }
    (0, sendResponse_utils_1.sendResponse)(res, {
        message: "Project Cover Image updated successfully",
        statusCode: 200,
        data: null,
    });
});
//* Delete Project
//* deleteProject
exports.deleteProject = (0, catchAsync_utils_1.catchAsync)(async (req, res, next) => {
    const { id } = req.params;
    const project = await projectmodel_1.default.findOne({
        _id: id,
        owner: req.user._id,
    });
    if (!project) {
        throw new appError_utils_1.default("Project not found or you are not the owner", 404);
    }
    if (project.cover_image?.public_id) {
        await (0, cloudinary_utils_1.deleteFile)(project.cover_image.public_id);
    }
    await project.deleteOne();
    (0, sendResponse_utils_1.sendResponse)(res, {
        message: "Project deleted successfully",
        statusCode: 200,
        data: null,
    });
});
//* Search Project
//* searchProjects
exports.searchProjects = (0, catchAsync_utils_1.catchAsync)(async (req, res, next) => {
    const search = String(req.query.q || "").trim();
    if (!search) {
        throw new appError_utils_1.default("Search query is required", 400);
    }
    const escapedSearch = search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const searchRegex = new RegExp(escapedSearch, "i");
    const projects = await projectmodel_1.default.find({
        visibility: enumtypes_1.ProjectVisibility.PUBLIC,
        $or: [
            { title: searchRegex },
            { description: searchRegex },
            { category: searchRegex },
            { tech_stack: searchRegex },
            { required_skills: searchRegex },
        ],
    }).populate("owner", "full_name profile_image");
    (0, sendResponse_utils_1.sendResponse)(res, {
        message: "Projects fetched successfully",
        statusCode: 200,
        data: projects,
    });
});
