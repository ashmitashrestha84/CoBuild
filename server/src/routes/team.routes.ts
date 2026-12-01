import express from "express";
import { authenticate } from "../middleware/auth.middleware";
import {
  getMyTeams,
  getTeambyProject,
  LeaveTeam,
  removeTeamMember,
  updateTeam,
} from "../controllers/team.controller";
import {
  getTeamByProjectSchema,
  leaveTeamSchema,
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

//* Leave Team
router.patch(
  "/:id/leave-team",
  authenticate(),
  validate(leaveTeamSchema),
  LeaveTeam,
);
export default router;
