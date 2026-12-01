"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.joinRequestIdSchema = exports.getProjectRequestsSchema = exports.createJoinRequestSchema = void 0;
const zod_1 = require("zod");
exports.createJoinRequestSchema = zod_1.z.object({
    body: zod_1.z
        .object({
        message: zod_1.z
            .string("message must be string")
            .trim()
            .min(1, "message is required")
            .max(500, "message cannot exceed 500 characters"),
    })
        .strict(),
    params: zod_1.z.object({
        projectId: zod_1.z.string().regex(/^[0-9a-fA-F]{24}$/, "Invalid project ID"),
    }),
    query: zod_1.z.object({}).default({}),
});
exports.getProjectRequestsSchema = zod_1.z.object({
    body: zod_1.z.object({}).default({}),
    params: zod_1.z.object({
        projectId: zod_1.z.string().regex(/^[0-9a-fA-F]{24}$/, "invalid project ID"),
    }),
    query: zod_1.z.object({
        page: zod_1.z.coerce.number().int().min(1).default(1),
        limit: zod_1.z.coerce.number().int().min(1).max(100).default(10),
    }),
});
exports.joinRequestIdSchema = zod_1.z.object({
    body: zod_1.z.object({}).default({}),
    params: zod_1.z.object({
        id: zod_1.z.string().regex(/^[0-9a-fA-F]{24}$/, "invalid join request ID"),
    }),
    query: zod_1.z.object({
        page: zod_1.z.coerce.number().int().min(1).default(1),
        limit: zod_1.z.coerce.number().int().min(1).max(100).default(10),
    }),
});
