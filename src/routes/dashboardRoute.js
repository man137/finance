import express from "express";
import { getDashboard } from "../controllers/dashboardControl.js";
import { mockAuth, allowRoles } from "../middleware/auth.js";

const router = express.Router();

router.use(mockAuth);

// analyst or admin only
router.get("/", allowRoles("analyst", "admin"), getDashboard);

export default router;