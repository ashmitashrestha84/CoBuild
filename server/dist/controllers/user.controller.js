"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteUser = exports.searchUsers = exports.updateProfileImage = exports.updateProfile = exports.getAllAdmins = exports.getAllUser = exports.getUserbyID = void 0;
const catchAsync_utils_1 = require("../utils/catchAsync.utils");
const usermodel_1 = __importDefault(require("../model/usermodel"));
const appError_utils_1 = __importDefault(require("../utils/appError.utils"));
const sendResponse_utils_1 = require("../utils/sendResponse.utils");
const cloudinary_utils_1 = require("../utils/cloudinary.utils");
const enumtypes_1 = require("../types/enumtypes");
const uploadFolder = "/profile_image";
//* get by id
exports.getUserbyID = (0, catchAsync_utils_1.catchAsync)(async (req, res, next) => {
    const { id } = req.params;
    const user = await usermodel_1.default.findOne({ _id: id });
    if (!user) {
        throw new appError_utils_1.default("User doesnot exist", 404);
    }
    (0, sendResponse_utils_1.sendResponse)(res, {
        message: "User Fetched Successsfully",
        statusCode: 200,
        data: user,
    });
});
//* get all
exports.getAllUser = (0, catchAsync_utils_1.catchAsync)(async (req, res, next) => {
    const user = await usermodel_1.default.find({ role: enumtypes_1.Role.USER });
    if (!user || user.length === 0) {
        throw new appError_utils_1.default("No User found", 404);
    }
    (0, sendResponse_utils_1.sendResponse)(res, {
        message: "User fetched Successfully",
        data: user,
        statusCode: 200,
    });
});
//* get all admin
exports.getAllAdmins = (0, catchAsync_utils_1.catchAsync)(async (req, res, next) => {
    const admins = await usermodel_1.default.find({
        role: {
            $in: [enumtypes_1.Role.ADMIN, enumtypes_1.Role.SUPER_ADMIN],
        },
    });
    res.status(201).json({
        message: "User fetched",
        status: "Success",
        success: true,
        data: admins,
    });
});
//*updateProfile
exports.updateProfile = (0, catchAsync_utils_1.catchAsync)(async (req, res, next) => {
    const { full_name, phone, bio, skills, github, linkedin, portfolio } = req.body;
    const user = await usermodel_1.default.findOne({ _id: req.user._id });
    if (!user) {
        throw new appError_utils_1.default("User does not exist", 404);
    }
    // Update only the fields provided by the user
    if (full_name !== undefined)
        user.full_name = full_name;
    if (phone !== undefined)
        user.phone = phone;
    if (bio !== undefined)
        user.bio = bio;
    if (skills !== undefined)
        user.skills = skills;
    if (github !== undefined)
        user.github = github;
    if (linkedin !== undefined)
        user.linkedin = linkedin;
    if (portfolio !== undefined)
        user.portfolio = portfolio;
    // Save updated information
    await user.save();
    (0, sendResponse_utils_1.sendResponse)(res, {
        message: "Profile updated successfully",
        statusCode: 200,
        data: user,
    });
});
//*updateProfileImage
exports.updateProfileImage = (0, catchAsync_utils_1.catchAsync)(async (req, res, next) => {
    const file = req.file;
    if (!file) {
        throw new appError_utils_1.default("profile_image is required", 400);
    }
    const user = await usermodel_1.default.findOne({ _id: req.user._id });
    if (!user) {
        throw new appError_utils_1.default("User doesnot exist", 404);
    }
    if (user.profile_image && user.profile_image.public_id) {
        await (0, cloudinary_utils_1.deleteFile)(user.profile_image.public_id);
    }
    const { path, public_id } = await (0, cloudinary_utils_1.upload)(file, uploadFolder);
    user.profile_image = {
        path,
        public_id,
    };
    await user.save();
    (0, sendResponse_utils_1.sendResponse)(res, {
        message: "Profile Image updated Successfully",
        statusCode: 200,
        data: null,
    });
});
//*searchUsers
exports.searchUsers = (0, catchAsync_utils_1.catchAsync)(async (req, res, next) => {
    const search = String(req.query.q).trim();
    const escapedSearch = search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const searchRegex = new RegExp(escapedSearch, "i");
    const users = await usermodel_1.default.find({
        _id: { $ne: req.user._id }, //$ne:excludes the id of the cureently loginuser and provide the id for the search user
        $or: [
            //$or:search by either name or skill
            { full_name: searchRegex },
            { skills: searchRegex },
        ],
    }).select("full_name profile_image bio skills github linkedin portfolio");
    (0, sendResponse_utils_1.sendResponse)(res, {
        message: "Users fetched successfully",
        statusCode: 200,
        data: users,
    });
});
//*deleteUser
exports.deleteUser = (0, catchAsync_utils_1.catchAsync)(async (req, res, next) => {
    const user = await usermodel_1.default.findOne({ _id: req.user._id });
    if (!user) {
        throw new appError_utils_1.default("User doesnot exist", 404);
    }
    if (user.profile_image?.public_id) {
        await (0, cloudinary_utils_1.deleteFile)(user.profile_image.public_id);
    }
    await user.deleteOne();
    (0, sendResponse_utils_1.sendResponse)(res, {
        message: "Account deleted successfully",
        statusCode: 200,
        data: null,
    });
});
