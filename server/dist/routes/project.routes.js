"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const auth_middleware_1 = require("../middleware/auth.middleware");
const multer_middleware_1 = require("../middleware/multer.middleware");
const project_controller_1 = require("../controllers/project.controller");
const validator_middleware_1 = require("../middleware/validator.middleware");
const project__validators_1 = require("../validators/project..validators");
const router = express_1.default.Router();
const upload = (0, multer_middleware_1.uploader)();
// Create project
router.post("/create", (0, auth_middleware_1.authenticate)(), upload.single("cover_image"), (0, validator_middleware_1.validate)(project__validators_1.createProjectSchema), project_controller_1.createProject);
// Get all projects
router.get("/", (0, auth_middleware_1.authenticate)(), project_controller_1.getAllProject);
// Get my projects
router.get("/myProject", (0, auth_middleware_1.authenticate)(), project_controller_1.getmyProject);
// Search projects
router.get("/search", (0, auth_middleware_1.authenticate)(), (0, validator_middleware_1.validate)(project__validators_1.searchProjectSchema), project_controller_1.searchProjects);
// Get project by ID
router.get("/:id", (0, auth_middleware_1.authenticate)(), (0, validator_middleware_1.validate)(project__validators_1.getProjectByIdSchema), project_controller_1.getProjectById);
// Update project
router.patch("/:id/update-project", (0, auth_middleware_1.authenticate)(), (0, validator_middleware_1.validate)(project__validators_1.updateProjectSchema), project_controller_1.updateProject);
// Update cover image
router.patch("/:id/cover-image", (0, auth_middleware_1.authenticate)(), (0, validator_middleware_1.validate)(project__validators_1.updateProjectCoverImageSchema), upload.single("cover_image"), project_controller_1.updateProjectCoverImage);
// Delete project
router.delete("/:id", (0, auth_middleware_1.authenticate)(), (0, validator_middleware_1.validate)(project__validators_1.deleteProjectSchema), project_controller_1.deleteProject);
exports.default = router;
