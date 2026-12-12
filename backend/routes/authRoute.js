import {LoginUser} from "../controller/authController.js";
import {RegisterUser} from "../controller/authController.js";
import express from 'express';
import { verifyToken,allowRoles } from "../middleware/authMiddleware.js";
const router=express.Router();
router.get("/farmer-test",verifyToken,allowRoles("farmer"),(req,res)=>{
    res.json({message:"welcome to Farmer Dashboard",
        user:req.user
    });
});
router.post("/register",RegisterUser);
router.post("/login",LoginUser);
export default router;