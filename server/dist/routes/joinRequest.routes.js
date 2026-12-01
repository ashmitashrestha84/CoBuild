"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const joinRequest_controller_1 = require("../controllers/joinRequest.controller");
const auth_middleware_1 = require("../middleware/auth.middleware");
const validator_middleware_1 = require("../middleware/validator.middleware");
const joinRequest_validator_1 = require("../validators/joinRequest.validator");
const router = express_1.default.Router();
// Create join request
router.post("/:projectId", (0, auth_middleware_1.authenticate)(), (0, validator_middleware_1.validate)(joinRequest_validator_1.createJoinRequestSchema), joinRequest_controller_1.createJoinRequest);
// Get all requests for a project
router.get("/project/:projectId", (0, auth_middleware_1.authenticate)(), (0, validator_middleware_1.validate)(joinRequest_validator_1.getProjectRequestsSchema), joinRequest_controller_1.getProjectJoinRequests);
//Get my project request
router.get("/my", (0, auth_middleware_1.authenticate)(), joinRequest_controller_1.getMyJoinRequests);
//accept join request
router.patch("/:id/accept-request", (0, auth_middleware_1.authenticate)(), joinRequest_controller_1.acceptJoinRequest);
//reject join request
router.patch("/:id/reject-request", (0, auth_middleware_1.authenticate)(), joinRequest_controller_1.rejectJoinRequest);
//cancel join request
router.patch("/:id/cancel-request", (0, auth_middleware_1.authenticate)(), joinRequest_controller_1.cancelJoinRequest);
exports.default = router;
