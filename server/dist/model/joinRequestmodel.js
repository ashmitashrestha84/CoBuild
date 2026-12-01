"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importStar(require("mongoose"));
const enumtypes_1 = require("../types/enumtypes");
const joinRequestSchema = new mongoose_1.default.Schema({
    project: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "project",
        required: [true, "Project ID is required"],
    },
    requester: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "user",
        required: [true, "User ID is required"],
    },
    message: {
        type: String,
        required: [true, "Message is required"],
        trim: true,
        maxlength: [500, "Message cannot exceed 500 characters"],
    },
    status: {
        type: String,
        enum: Object.values(enumtypes_1.RequestStatus),
        default: enumtypes_1.RequestStatus.PENDING,
    },
    respondedAt: {
        type: Date,
        default: null,
    },
    respondedBy: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "user",
        default: null,
    },
}, {
    timestamps: true,
});
// Prevent duplicate pending requests
joinRequestSchema.index({ project: 1, requester: 1 }, {
    unique: true,
    partialFilterExpression: {
        status: enumtypes_1.RequestStatus.PENDING,
    },
});
const JoinRequest = mongoose_1.default.model("joinRequest", joinRequestSchema);
exports.default = JoinRequest;
