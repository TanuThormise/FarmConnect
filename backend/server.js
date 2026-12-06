import express from "express";
import dotenv from 'dotenv';
import pool from "./config/db.js";
dotenv.config();
const app=express();
app.use(express.json());
pool.query("SELECT NOW()")
   .then(result=>{
    console.log("db connected");
    console.log(result.rows[0]);
   })
   .catch(error=>{
    console.log("connection failed",error.message);
   })

const PORT=process.env.PORT || 5000;
app.listen(PORT,()=>{
    console.log("app running on ",PORT);
});