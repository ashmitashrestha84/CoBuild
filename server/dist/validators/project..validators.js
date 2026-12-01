"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.searchProjectSchema = exports.updateProjectCoverImageSchema = exports.deleteProjectSchema = exports.getProjectByIdSchema = exports.updateProjectSchema = exports.createProjectSchema = void 0;
const zod_1 = require("zod");
const enumtypes_1 = require("../types/enumtypes");
//* Create Project
exports.createProjectSchema = zod_1.z.object({
    body: zod_1.z.object({
        title: zod_1.z
            .string("title must be string")
            .min(3, "title must be at least 3 characters long")
            .max(100, "title must not exceed 100 characters"),
        description: zod_1.z
            .string("description must be string")
            .min(10, "description must be at least 10 characters long"),
        category: zod_1.z
            .string("category must be string")
            .min(1, "category is required"),
        tech_stack: zod_1.z
            .array(zod_1.z.string().min(1))
            .min(1, "at least one technology is required"),
        status: zod_1.z.enum(enumtypes_1.ProjectStatus).optional(),
        visibility: zod_1.z.enum(enumtypes_1.ProjectVisibility).optional(),
        required_skills: zod_1.z.array(zod_1.z.string().min(1)).optional(),
        github_url: zod_1.z.url("invalid github URL").optional(),
        demo_url: zod_1.z.url("invalid demo URL").optional(),
    }),
    params: zod_1.z.object({}).default({}),
    query: zod_1.z.object({}).default({}),
});
//* Update Project
exports.updateProjectSchema = zod_1.z.object({
    body: zod_1.z
        .object({
        title: zod_1.z
            .string("title must be string")
            .min(3, "title must be at least 3 characters long")
            .max(100, "title must not exceed 100 characters")
            .optional(),
        description: zod_1.z
            .string("description must be string")
            .min(10, "description must be at least 10 characters long")
            .optional(),
        category: zod_1.z
            .string("category must be string")
            .min(1, "category is required")
            .optional(),
        tech_stack: zod_1.z
            .array(zod_1.z.string().min(1))
            .min(1, "at least one technology is required")
            .optional(),
        status: zod_1.z.enum(enumtypes_1.ProjectStatus).optional(),
        visibility: zod_1.z.enum(enumtypes_1.ProjectVisibility).optional(),
        required_skills: zod_1.z.array(zod_1.z.string().min(1)).optional(),
        github_url: zod_1.z.url("invalid github URL").optional(),
        demo_url: zod_1.z.url("invalid demo URL").optional(),
    })
        .strict(),
    params: zod_1.z.object({
        id: zod_1.z.string().regex(/^[0-9a-fA-F]{24}$/, "invalid project ID"),
    }),
    query: zod_1.z.object({}).default({}),
});
//* Get Project By ID
exports.getProjectByIdSchema = zod_1.z.object({
    body: zod_1.z.object({}).default({}),
    params: zod_1.z.object({
        id: zod_1.z.string().regex(/^[0-9a-fA-F]{24}$/, "invalid project ID"),
    }),
    query: zod_1.z.object({}).default({}),
});
//* Delete Project
exports.deleteProjectSchema = zod_1.z.object({
    body: zod_1.z.object({}).default({}),
    params: zod_1.z.object({
        id: zod_1.z.string().regex(/^[0-9a-fA-F]{24}$/, "invalid project ID"),
    }),
    query: zod_1.z.object({}).default({}),
});
//* Update Project Cover Image
exports.updateProjectCoverImageSchema = zod_1.z.object({
    body: zod_1.z.object({}).default({}),
    params: zod_1.z.object({
        id: zod_1.z.string().regex(/^[0-9a-fA-F]{24}$/, "invalid project ID"),
    }),
    query: zod_1.z.object({}).default({}),
});
//* Search Project
exports.searchProjectSchema = zod_1.z.object({
    body: zod_1.z.object({}).default({}),
    params: zod_1.z.object({}).default({}),
    query: zod_1.z.object({
        q: zod_1.z.string().optional(),
        category: zod_1.z.string().optional(),
        status: zod_1.z.enum(["PLANNING", "IN_PROGRESS", "COMPLETED"]).optional(),
        visibility: zod_1.z.enum(["PUBLIC", "PRIVATE"]).optional(),
        page: zod_1.z.coerce.number().int().min(1).default(1),
        limit: zod_1.z.coerce.number().int().min(1).max(100).default(10),
    }),
});
