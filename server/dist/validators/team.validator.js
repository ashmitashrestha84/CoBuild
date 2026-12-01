"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.leaveTeamSchema = exports.removeTeamMemberSchema = exports.updateTeamSchema = exports.getTeamByProjectSchema = void 0;
const zod_1 = require("zod");
//* getTeamByProject
exports.getTeamByProjectSchema = zod_1.z.object({
    params: zod_1.z.object({
        projectId: zod_1.z
            .string("projectId must be a string")
            .regex(/^[0-9a-fA-F]{24}$/, "Invalid ProjectId"),
    }),
});
//* update Team
exports.updateTeamSchema = zod_1.z.object({
    params: zod_1.z.object({
        id: zod_1.z.string("id must be string").regex(/^[0-9a-fA-F]{24}$/, "Invalid id"),
    }),
    body: zod_1.z
        .object({
        name: zod_1.z
            .string("Team name must be a string")
            .trim()
            .min(3, "Team name must be at least 3 characters long")
            .max(50, "Team name cannot exceed 50 characters")
            .optional(),
        max_members: zod_1.z
            .number("max_members must be a number")
            .int("max_members must be an integer")
            .min(2, "Team must have at least 2 members capacity")
            .optional(),
    })
        .refine((data) => data.name !== undefined || data.max_members !== undefined, {
        message: "At least one field is required to update the team",
    }),
});
//* removeTeamMember
exports.removeTeamMemberSchema = zod_1.z.object({
    params: zod_1.z.object({
        id: zod_1.z
            .string("Team ID must be a string")
            .regex(/^[0-9a-fA-F]{24}$/, "Invalid Team ID"),
    }),
    body: zod_1.z.object({
        memberId: zod_1.z
            .string("Member ID must be a string")
            .regex(/^[0-9a-fA-F]{24}$/, "Invalid Member ID"),
    }),
});
//* Leave Team
exports.leaveTeamSchema = zod_1.z.object({
    params: zod_1.z.object({
        id: zod_1.z
            .string("Team ID must be a string")
            .regex(/^[0-9a-fA-F]{24}$/, "Invalid Team ID"),
    }),
});
