import express from "express";
import recordController from "../controllers/record.controller.js";
import { authMiddleware } from "../middleware/auth.js";
import { authorize } from "../middleware/role.js";
import { validateRecord } from "../middleware/validation.js";

const router = express.Router();

router.post(
  "/",
  authMiddleware,
  authorize("admin"),
  validateRecord,
  recordController.createRecord,
);

router.get(
  "/",
  authMiddleware,
  authorize("admin", "analyst"),
  recordController.getRecords,
);

router.get(
  "/:id",
  authMiddleware,
  authorize("admin", "analyst"),
  recordController.getRecordById,
);

router.put(
  "/:id",
  authMiddleware,
  authorize("admin"),
  validateRecord,
  recordController.updateRecord,
);

router.delete(
  "/:id",
  authMiddleware,
  authorize("admin"),
  recordController.deleteRecord,
);

export default router;
