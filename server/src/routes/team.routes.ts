import express from "express";
import { authenticate } from "../middleware/auth.middleware";
import {
  getMyTeams,
  getTeambyProject,
  removeTeamMember,
  updateTeam,
} from "../controllers/team.controller";
import {
  getTeamByProjectSchema,
  removeTeamMemberSchema,
  updateTeamSchema,
} from "../validators/team.validator";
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
//* removeTeamMember
router.patch(
  "/:id/remove-member",
  authenticate(),
  validate(removeTeamMemberSchema),
  removeTeamMember,
);
export default router;
