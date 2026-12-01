import { z } from "zod";

//* getTeamByProject
export const getTeamByProjectSchema = z.object({
  params: z.object({
    projectId: z
      .string("projectId must be a string")
      .regex(/^[0-9a-fA-F]{24}$/, "Invalid ProjectId"),
  }),
});

//* update Team
export const updateTeamSchema = z.object({
  params: z.object({
    id: z.string("id must be string").regex(/^[0-9a-fA-F]{24}$/, "Invalid id"),
  }),
  body: z
    .object({
      name: z
        .string("Team name must be a string")
        .trim()
        .min(3, "Team name must be at least 3 characters long")
        .max(50, "Team name cannot exceed 50 characters")
        .optional(),

      max_members: z
        .number("max_members must be a number")
        .int("max_members must be an integer")
        .min(2, "Team must have at least 2 members capacity")
        .optional(),
    })
    .refine(
      (data) => data.name !== undefined || data.max_members !== undefined,
      {
        message: "At least one field is required to update the team",
      },
    ),
});

//* removeTeamMember
export const removeTeamMemberSchema = z.object({
  params: z.object({
    id: z
      .string("Team ID must be a string")
      .regex(/^[0-9a-fA-F]{24}$/, "Invalid Team ID"),
  }),

  body: z.object({
    memberId: z
      .string("Member ID must be a string")
      .regex(/^[0-9a-fA-F]{24}$/, "Invalid Member ID"),
  }),
});

//* Leave Team
export const leaveTeamSchema = z.object({
  params: z.object({
    id: z
      .string("Team ID must be a string")
      .regex(/^[0-9a-fA-F]{24}$/, "Invalid Team ID"),
  }),
});
