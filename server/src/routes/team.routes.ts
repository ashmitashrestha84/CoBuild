import express from "express";
import { authenticate } from "../middleware/auth.middleware";
import { getTeambyProject } from "../controllers/team.controller";

const router = express.Router();

//get team by project
router.get("/project/:projectId", authenticate(), getTeambyProject);

export default router;
