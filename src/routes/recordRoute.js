import express from "express";
import {
  createRecord,
  getRecords,
  updateRecord,
  deleteRecord,
} from "../controllers/recordControl.js";

import { mockAuth, allowRoles } from "../middleware/auth.js";

const router = express.Router();

// apply security
router.use(mockAuth);

// viewer , analyst , admin
router.get("/", allowRoles("viewer", "analyst", "admin"), getRecords);

// only admin thing
router.post("/", allowRoles("admin"), createRecord);
router.put("/:id", allowRoles("admin"), updateRecord);
router.delete("/:id", allowRoles("admin"), deleteRecord);

export default router;
