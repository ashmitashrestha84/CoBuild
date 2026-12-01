"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loginUserSchema = exports.registerUserSchema = void 0;
const zod_1 = require("zod");
exports.registerUserSchema = zod_1.z.object({
    body: zod_1.z.object({
        full_name: zod_1.z
            .string("fullname must be string")
            .min(3, "fullname must be at least 3 character long")
            .max(50, "fullname must not exceed 50 characters"),
        email: zod_1.z.email({
            error: (issue) => issue.input === undefined
                ? "email is required"
                : "invalid email format",
        }),
        password: zod_1.z
            .string("password must be string")
            .min(6, "password must be at least 6 character long"),
        phone: zod_1.z.coerce.number().optional(),
        bio: zod_1.z.string().max(300).optional(),
        skills: zod_1.z
            .union([
            zod_1.z.array(zod_1.z.string()),
            zod_1.z.string().transform((value) => JSON.parse(value)),
        ])
            .optional(),
        github: zod_1.z.string().optional(),
        linkedin: zod_1.z.string().optional(),
        portfolio: zod_1.z.string().optional(),
    }),
    params: zod_1.z.object({}).default({}),
    query: zod_1.z.object({}).default({}),
});
exports.loginUserSchema = zod_1.z.object({
    body: zod_1.z.object({
        email: zod_1.z.email({
            error: (issue) => issue.input === undefined
                ? "email is required"
                : "invalid email format",
        }),
        password: zod_1.z
            .string("password must be string")
            .min(6, "password must be at least 6 character long"),
    }),
    params: zod_1.z.object({}).default({}),
    query: zod_1.z.object({}).default({}),
});
