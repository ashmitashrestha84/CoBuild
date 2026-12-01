import express from "express";
import { authenticate } from "../middleware/auth.middleware";
import { getMyTeams, getTeambyProject } from "../controllers/team.controller";

const router = express.Router();

//get team by project
router.get("/project/:projectId", authenticate(), getTeambyProject);

//get my teams
router.get("/my-teams", authenticate(), getMyTeams);

export default router;
