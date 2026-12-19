import pool from "../config/db.js";
export const getFarmerRequests = async (req, res) => {
    try {
        const farmerId = req.user.id;
        const result = await pool.query(
            `SELECT
                wr.id,
                u.full_name AS worker_name,
                wp.village,
                wr.work_date,
                wr.work_description,
                wr.offered_wage,
                wr.status,
                wr.created_at,
                CASE
                    WHEN wr.status = 'accepted' THEN u.phone
                    ELSE NULL
                END AS worker_phone
            FROM work_requests AS wr
            INNER JOIN worker_profiles AS wp
                ON wr.worker_id = wp.id
            INNER JOIN users AS u
                ON wp.user_id = u.id
            WHERE wr.farmer_id = $1
            AND wr.work_date = CURRENT_DATE
            ORDER BY wr.created_at DESC`,
            [farmerId]
        );
        return res.status(200).json({
            message: "Farmer requests fetched successfully",
            totalRequests: result.rows.length,
            requests: result.rows
        });
    } catch (error) {
        console.log("Get farmer requests error:", error.message);
        return res.status(500).json({
            message: "Internal server error"
        });
    }
};