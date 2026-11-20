import express from "express";
import {
  createJoinRequest,
  getProjectJoinRequests,
} from "../controllers/joinRequest.controller";
import { authenticate } from "../middleware/auth.middleware";
import { validate } from "../middleware/validator.middleware";
import { createJoinRequestSchema } from "../validators/joinRequest.validator";

const router = express.Router();
router.post(
  "/join-request/:projectId",
  authenticate,
  validate(createJoinRequestSchema),
  createJoinRequest,
);

router.get("/project/:projectId", authenticate, getProjectJoinRequests);

export default router;
