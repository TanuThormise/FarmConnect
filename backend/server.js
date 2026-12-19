
import express from "express";
import dotenv from "dotenv";
import cors from "cors";

import pool from "./config/db.js";
import authRoute from "./routes/authRoute.js";
import workerRoute from "./routes/workerRoute.js";
import farmerRoute from "./routes/farmerRoutes.js";

dotenv.config();

const app = express();

const allowedOrigins = [
    "http://localhost:5173",
    process.env.FRONTEND_URL
].filter(Boolean);

app.use(cors({
    origin: allowedOrigins
}));

app.use(express.json());

pool.query("SELECT NOW()")
    .then(result => {
        console.log("DB connected");
        console.log(result.rows[0]);
    })
    .catch(error => {
        console.log("Connection failed", error.message);
    });

app.use("/api/auth", authRoute);
app.use("/api/workers", workerRoute);
app.use("/api/farmers", farmerRoute);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log("App running on", PORT);
});
