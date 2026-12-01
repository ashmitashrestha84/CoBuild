"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.searchProfileSchema = exports.updateProfileSchema = void 0;
const zod_1 = __importDefault(require("zod"));
exports.updateProfileSchema = zod_1.default.object({
    body: zod_1.default.object({
        full_name: zod_1.default
            .string()
            .min(3, "Name must be at least 3 characters")
            .max(50, "Name must not exceed 50 characters")
            .optional(),
        phone: zod_1.default.string().optional(),
        bio: zod_1.default.string().max(300, "Bio must not exceed 300 characters").optional(),
        skills: zod_1.default.array(zod_1.default.string()).optional(),
        github: zod_1.default.url("Invalid GitHub URL").optional(),
        linkedin: zod_1.default.url("Invalid LinkedIn URL").optional(),
        portfolio: zod_1.default.url("Invalid portfolio URL").optional(),
    }),
    params: zod_1.default.object({}).default({}),
    query: zod_1.default.object({}).default({}),
});
exports.searchProfileSchema = zod_1.default.object({
    body: zod_1.default.object({}).default({}),
    params: zod_1.default.object({}).default({}),
    query: zod_1.default.object({
        q: zod_1.default.string().min(2, "Search must contain at least 2 characters"),
    }),
});
