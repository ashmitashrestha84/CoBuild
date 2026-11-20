import express from "express";
import {
  createJoinRequest,
  getProjectJoinRequests,
} from "../controllers/joinRequest.controller";
import { authenticate } from "../middleware/auth.middleware";
import { validate } from "../middleware/validator.middleware";
import { createJoinRequestSchema } from "../validators/joinRequest.validator";

const router = express.Router();

// Create join request
router.post(
  "/:projectId",
  authenticate(),
  validate(createJoinRequestSchema),
  createJoinRequest,
);

// Get all requests for a project
router.get("/project/:projectId", authenticate(), getProjectJoinRequests);

export default router;
