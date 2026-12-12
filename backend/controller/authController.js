import pool from "../config/db.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
const client=await pool.connect();
export const RegisterUser = async (req, res) => {
    try {
        const { full_name, email, password, role, phone, gender, village, work_type, experience, daily_wage, description } = req.body;
        if (!full_name || !email || !password || !role) {
            return res.status(400).json({ message: "Please fill all the required Fields" });
        }
        if (password.length < 8) {
            return res.status(400).json({ message: "Password must be greater tahn 8 characters" });
        }
        const user_role = role.toLowerCase();
        if (!["farmer", "worker"].includes(role)) {
            return res.status(400).json({
                message: "role must be either farmer or worker"
            });
        }
        if (user_role === "worker") {
            if (!village || daily_wage == null || !phone) {
                return res.status(400).json({ message: "please fill all the required fields" });
            }
             console.log("daily wage type",typeof daily_wage);
             console.log("daily wage value",daily_wage);
        if (!Number.isFinite(Number(daily_wage)) || Number(daily_wage) < 0) {
            return res.status(400).json({ message: "daily wage must be positive" });
        }
           }
        const hashedpassword = await bcrypt.hash(password, 10);

        const result = await client.query(`INSERT INTO users
            (full_name, email, password, role, phone, gender)
            VALUES ($1, $2, $3, $4, $5, $6)
            RETURNING id, full_name, email, role, phone, gender`,
            [
                full_name.trim(),
                email.trim().toLowerCase(),
                hashedpassword,
                user_role,
                phone || null,
                gender || null
            ]);
        const user = result.rows[0];
        if (role === "worker") {
            await client.query(`insert into worker_profiles (user_id, village, work_type, experience, daily_wage, description)
                VALUES ($1, $2, $3, $4, $5, $6)`, [user.id,
                village,
                work_type,
            experience ?? 0,
                daily_wage,
            description || null]);

        }
        await client.query("commit");
        return res.status(200).json({ message: "User registered sucessfullyy" });
    } catch (error) {
        await client.query("ROLLBACK");
        console.log("registration error",error);
        return res.status(500).json({ message: "Internal server Error",error:error.message });
    }
};
export const LoginUser = async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({
                messsage: "both fields are required"
            });
        }
        const normemail=email.trim().toLowerCase();
        const result = await client.query("select * from users where email=$1", [normemail]);
        if (result.rows.length === 0) {
            return res.status(400).json({ 
                message: "user not found"
            });
        }
        const user = result.rows[0];
        const ispass = await bcrypt.compare(password, user.password);
        if (!ispass) {
            return res.status(400).json({
                message: "wrong password "
            });
        }
        const token = jwt.sign(
            {
                id: user.id,
                role: user.role
            },
            process.env.JWT_SECRET,
            {
                expiresIn: process.env.JWT_EXPIRES_IN || "1d"
            }
        );
        return res.status(200).json({
            message: "Login successful",
            token,
            user: {
                id: user.id,
                full_name: user.full_name,
                email: user.email,
                role: user.role
            }
        });

    } catch (error) {
        console.error("login error", error.message);
        return res.status(500).json({ message: "Internal Server Error" ,error:error.message});
    }
};