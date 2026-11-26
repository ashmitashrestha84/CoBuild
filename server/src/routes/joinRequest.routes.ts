import express from "express";
import {
  createJoinRequest,
  getMyJoinRequests,
  getProjectJoinRequests,
} from "../controllers/joinRequest.controller";
import { authenticate } from "../middleware/auth.middleware";
import { validate } from "../middleware/validator.middleware";
import {
  createJoinRequestSchema,
  getProjectRequestsSchema,
} from "../validators/joinRequest.validator";

const router = express.Router();

// Create join request
router.post(
  "/:projectId",
  authenticate(),
  validate(createJoinRequestSchema),
  createJoinRequest,
);

// Get all requests for a project
router.get(
  "/project/:projectId",
  authenticate(),
  validate(getProjectRequestsSchema),
  getProjectJoinRequests,
);
//Get my project request
router.get("/my", authenticate(), getMyJoinRequests);

export default router;
