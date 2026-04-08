import express from "express";
import userController from "../controllers/user.controller.js";
import { authMiddleware } from "../middleware/auth.js";
import { authorize } from "../middleware/role.js";
import { validateUser } from "../middleware/validation.js";

const router = express.Router();

router.post(
  "/",
  authMiddleware,
  authorize("admin"),
  validateUser,
  userController.createUser,
);

// only admin can see users
router.get("/", authMiddleware, authorize("admin"), userController.getUsers);

router.get(
  "/:id",
  authMiddleware,
  authorize("admin"),
  userController.getUserById,
);

router.put(
  "/:id",
  authMiddleware,
  authorize("admin"),
  validateUser,
  userController.updateUser,
);

router.delete(
  "/:id",
  authMiddleware,
  authorize("admin"),
  userController.deleteUser,
);

router.patch(
  "/:id/toggle-status",
  authMiddleware,
  authorize("admin"),
  userController.toggleUserStatus,
);

export default router;
