import { getFarmerRequests } from "../controller/FarmerController.js";
import express from "express";
import { verifyToken,allowRoles } from "../middleware/authMiddleware.js";
const router=express.Router();
router.get("/requests",verifyToken,allowRoles("farmer"),getFarmerRequests);
export default router;
