import express from "express";
import dotenv from 'dotenv';
import cors from 'cors';
import pool from "./config/db.js";
import authRoute from "./routes/authRoute.js";
import workerRoute from "./routes/workerRoute.js";
import farmerRoute from "./routes/farmerRoutes.js";
dotenv.config();
const app=express();
app.use(cors({
      origin: "http://localhost:5173"
}));
app.use(express.json());
pool.query("SELECT NOW()")
   .then(result=>{
    console.log("db connected");
    console.log(result.rows[0]);
   })
   .catch(error=>{
    console.log("connection failed",error.message);
   })
app.use("/api/auth",authRoute);
app.use("/api/workers",workerRoute);
app.use("/api/farmers",farmerRoute);
const PORT=process.env.PORT || 5000;
app.listen(PORT,()=>{
    console.log("app running on ",PORT);
});