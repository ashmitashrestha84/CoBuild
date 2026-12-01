"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const enumtypes_1 = require("../types/enumtypes");
const imagemodel_1 = require("./imagemodel");
const userSchema = new mongoose_1.default.Schema({
    full_name: {
        type: String,
        required: [true, "full_name is required"],
        minLength: [3, "name must be at least 3 characters long"],
        trim: true,
    },
    email: {
        type: String,
        required: [true, "email is required"],
        unique: [true, "user already exists"],
        trim: true,
    },
    password: {
        type: String,
        select: false,
        required: [true, "password is required"],
    },
    role: {
        type: String,
        enum: Object.values(enumtypes_1.Role),
        default: enumtypes_1.Role.USER,
    },
    profile_image: {
        type: imagemodel_1.imageSchema,
        default: null,
    },
    phone: {
        type: Number,
        required: false,
    },
    // Profile information
    bio: {
        type: String,
        trim: true,
        maxlength: [300, "Bio cannot exceed 300 characters"],
    },
    skills: {
        type: [String],
        default: [],
    },
    github: {
        type: String,
        trim: true,
    },
    linkedin: {
        type: String,
        trim: true,
    },
    portfolio: {
        type: String,
        trim: true,
    },
    isEmailVerified: {
        type: Boolean,
        default: false,
    },
    resetPasswordToken: {
        type: String,
        select: false,
    },
    resetPasswordExpires: {
        type: Date,
        select: false,
    },
}, { timestamps: true });
const User = mongoose_1.default.model("user", userSchema);
exports.default = User;
