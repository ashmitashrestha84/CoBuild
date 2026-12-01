import express from "express";
import { authenticate } from "../middleware/auth.middleware";
import { getMyTeams, getTeambyProject, updateTeam } from "../controllers/team.controller";
import { getTeamByProjectSchema, updateTeamSchema } from "../validators/team.validator";
import { validate } from "../middleware/validator.middleware";

const router = express.Router();

//get team by project
router.get(
  "/project/:projectId",
  authenticate(),
  validate(getTeamByProjectSchema),
  getTeambyProject,
);

//get my teams
router.get("/my-teams", authenticate(), getMyTeams);

//* updateTeam
router.patch(
  "/:id/update-team",
  authenticate(),
  validate(updateTeamSchema),
  updateTeam,
);

export default router;
