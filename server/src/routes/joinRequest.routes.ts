import express from "express";
import {
  acceptJoinRequest,
  cancelJoinRequest,
  createJoinRequest,
  getMyJoinRequests,
  getProjectJoinRequests,
  rejectJoinRequest,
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

//accept join request
router.patch("/:id/accept-request", authenticate(), acceptJoinRequest);

//reject join request
router.patch("/:id/reject-request", authenticate(), rejectJoinRequest);

//cancel join request
router.patch("/:id/cancel-request", authenticate(), cancelJoinRequest);

export default router;
