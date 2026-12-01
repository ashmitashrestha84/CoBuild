"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const auth_middleware_1 = require("../middleware/auth.middleware");
const user_controller_1 = require("../controllers/user.controller");
const enumtypes_1 = require("../types/enumtypes");
const multer_middleware_1 = require("../middleware/multer.middleware");
const validator_middleware_1 = require("../middleware/validator.middleware");
const user_validator_1 = require("../validators/user.validator");
const router = express_1.default.Router();
const upload = (0, multer_middleware_1.uploader)();
// Get all users (Admin and Super Admin)
router.get("/users", (0, auth_middleware_1.authenticate)(enumtypes_1.All_Admin), user_controller_1.getAllUser);
// Get all admins (Admin and Super Admin)
router.get("/admin", (0, auth_middleware_1.authenticate)(enumtypes_1.All_Admin), user_controller_1.getAllAdmins);
//search user
router.get("/search", (0, auth_middleware_1.authenticate)(), (0, validator_middleware_1.validate)(user_validator_1.searchProfileSchema), user_controller_1.searchUsers);
// Get user by ID
router.get("/:id", (0, auth_middleware_1.authenticate)(), user_controller_1.getUserbyID);
// update profile
router.patch("/profile", (0, auth_middleware_1.authenticate)(), (0, validator_middleware_1.validate)(user_validator_1.updateProfileSchema), user_controller_1.updateProfile);
// Update profile image
router.patch("/profile-image", (0, auth_middleware_1.authenticate)(), upload.single("profile_image"), user_controller_1.updateProfileImage);
// Delete user
router.delete("/delete-account", (0, auth_middleware_1.authenticate)(), user_controller_1.deleteUser);
exports.default = router;
