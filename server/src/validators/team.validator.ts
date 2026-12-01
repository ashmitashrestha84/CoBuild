import { z } from "zod";

//* getTeamByProject
export const getTeamByProjectSchema = z.object({
  params: z.object({
    projectId: z
      .string("projectId must be a string")
      .regex(/^[0-9a-fA-F]{24}$/, "Invalid ProjectId"),
  }),
});
