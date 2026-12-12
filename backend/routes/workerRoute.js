import { getWorkerProfiles ,updateWorkerProfiles,getAvailability,updateAvailability} from "../controller/workerController.js";
import express from "express";
import { verifyToken,allowRoles } from "../middleware/authMiddleware.js";
const router=express.Router();
router.get("/profile",verifyToken,allowRoles("worker"),getWorkerProfiles);
router.put("/profile",verifyToken,allowRoles("worker"),updateWorkerProfiles);
router.get("/availability",verifyToken,allowRoles("worker"),getAvailability);
router.put("/availability",verifyToken,allowRoles("worker"),updateAvailability); 
export default router; 