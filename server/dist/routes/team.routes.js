"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const auth_middleware_1 = require("../middleware/auth.middleware");
const team_controller_1 = require("../controllers/team.controller");
const team_validator_1 = require("../validators/team.validator");
const validator_middleware_1 = require("../middleware/validator.middleware");
const router = express_1.default.Router();
//get team by project
router.get("/project/:projectId", (0, auth_middleware_1.authenticate)(), (0, validator_middleware_1.validate)(team_validator_1.getTeamByProjectSchema), team_controller_1.getTeambyProject);
//get my teams
router.get("/my-teams", (0, auth_middleware_1.authenticate)(), team_controller_1.getMyTeams);
//* updateTeam
router.patch("/:id/update-team", (0, auth_middleware_1.authenticate)(), (0, validator_middleware_1.validate)(team_validator_1.updateTeamSchema), team_controller_1.updateTeam);
//* removeTeamMember
router.patch("/:id/remove-member", (0, auth_middleware_1.authenticate)(), (0, validator_middleware_1.validate)(team_validator_1.removeTeamMemberSchema), team_controller_1.removeTeamMember);
//* Leave Team
router.patch("/:id/leave-team", (0, auth_middleware_1.authenticate)(), (0, validator_middleware_1.validate)(team_validator_1.leaveTeamSchema), team_controller_1.LeaveTeam);
exports.default = router;
