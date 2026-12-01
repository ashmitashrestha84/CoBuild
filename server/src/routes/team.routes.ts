import express from "express";
import { authenticate } from "../middleware/auth.middleware";
import { getMyTeams, getTeambyProject } from "../controllers/team.controller";
import { getTeamByProjectSchema } from "../validators/team.validator";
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

export default router;
