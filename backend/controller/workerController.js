import pool from "../config/db.js";
export const getWorkerProfiles = async (req, res) => {
    try {
        const userId = req.user.id;
        const result = await pool.query(`select users.id,users.full_name,users.email,users.phone,
            users.gender,worker_profiles.village,
            worker_profiles.work_type,worker_profiles.experience,worker_profiles.daily_wage,
            worker_profiles.description from users inner join worker_profiles on 
            users.id=worker_profiles.user_id where users.id=$1`, [userId]);
        if (result.rows.length == 0) {
            return res.status(404).json({ message: "worker profile not found" });
        }
        return res.status(200).json({
            message: "Worker profile fetched successfully",
            worker: result.rows[0]
        });
    } catch (error) {
        console.log("get worker profile error", error.message);
        return res.status(500).json({ message: "internal server error" });
    }
};
export const updateWorkerProfiles = async (req, res) => {
    try {
        const userId = req.user.id;
        const { village, work_type, experience, daily_wage, description } = req.body;
        if (!village || !work_type || !experience || !daily_wage || !description) {
            return res.staus(400).json({ message: "all fields are required to fill" });
        }
        if (!Number.isInteger(Number(experience)) || Number(experience) < 0 || !Number.isFinite(Number(daily_wage)) || Number(daily_wage) < 0) {
            return res.status(400).json({
                message: "invalid experience or daily wage"
            });
        }
        const result = await pool.query(`update worker_profiles set village=$1,work_type=$2,experience=$3,daily_wage=$4,description=$5 where user_id=$6 returning *`, [village.trim(), work_type.trim(), Number(experience), Number(daily_wage), description || null, userId]);
        if (result.rows.length == 0) {
            return res.status(404).json({ message: "worker profile not found" });
        }
        return res.status(200).json({
            message: "worker profile updated successfully",
            worker: result.rows[0]
        });

    } catch (error) {
        console.log("update worker error :".error.message);
        return res.status(500).json({ message: "internal server error" });
    }
};
export const updateAvailability = async (req, res) => {
    try {
        const userId = req.user.id;
        const { status } = req.body;
        if (!["available", "unavailable"].includes(status)) {
            return res.status(400).json({ message: "invalid availablility status" });
        }
        const result = await pool.query(`insert into worker_availability (worker_id,available_date,status) select id,current_date,$1 from worker_profiles where user_id=$2 on conflict (worker_id,available_date) do update set status=EXCLUDED.status returning *`, [status, userId]);
        if (result.rows.length == 0) {
            return res.status(404).json({ message: "worker not found" });
        }
        return res.status(200).json({ message: "Availability updated successfully ", availability: result.rows[0] });
    } catch (error) {
        console.log("update availability error", error.message);
        return res.status(500).json({ message: "internal server error" });
    }
};
export const getAvailability = async (req, res) => {
    try {
        const userId = req.user.id;
        const result = await pool.query(`select worker_availability.status,worker_availability.available_date from worker_availability inner join worker_profiles on worker_availability.worker_id=worker_profiles.id where worker_profiles.user_id=$1 and worker_availability.available_date=current_date`, [userId]);
        return res.status(200).json({ availability: result.rows[0] || { status: "Unavailable" } });
    } catch (error) {
        console.log("get availability error", error.message);
        return res.status(500).json({
            message: "internal server error"
        });
    }
}; export const searchAvailableWorkers = async (req, res) => {
    try {
        const { date, village, gender, work_type } = req.query;
        const result = await pool.query(
            `SELECT
                users.id,
                worker_profiles.id AS worker_id,
                users.full_name,
                users.phone,
                users.gender,
                worker_profiles.village,
                worker_profiles.work_type,
                worker_profiles.experience,
                worker_profiles.daily_wage,
                worker_profiles.description,
                worker_availability.available_date
            FROM users
            INNER JOIN worker_profiles
                ON users.id = worker_profiles.user_id
            INNER JOIN worker_availability
                ON worker_profiles.id = worker_availability.worker_id
            WHERE
                worker_availability.available_date =
                    COALESCE($1::date, CURRENT_DATE)
                AND worker_availability.status = 'available'
                AND ($2::text IS NULL OR
                    LOWER(worker_profiles.village) = LOWER($2))
                AND ($3::text IS NULL OR $3 = 'Both' OR
                    LOWER(users.gender) = LOWER($3))
                AND ($4::text IS NULL OR
                    LOWER(worker_profiles.work_type) = LOWER($4))
                AND NOT EXISTS (
                    SELECT 1
                    FROM bookings
                    WHERE bookings.worker_id = worker_profiles.id
                    AND bookings.booking_date =
                        worker_availability.available_date
                    AND bookings.status = 'confirmed' )
            ORDER BY worker_profiles.daily_wage ASC`,
            [date || null, village || null, gender && gender !== "Both" ? gender : null, work_type || null]);
        return res.status(200).json({
            message: "Available workers fetched successfully",
            totalWorkers: result.rows.length,
            workers: result.rows
        });
    } catch (error) {
        console.log("Search workers error:", error.message);
        return res.status(500).json({
            message: "Internal server error"
        });
    }
};
export const createWorkRequest = async (req, res) => {
    try {
        const farmerId = req.user.id;
        const {
            worker_id,
            work_date,
            work_description,
            offered_wage
        } = req.body;
        // Validate required fields
        if (!worker_id || !work_description || !offered_wage || !work_date) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }
        if (!Number.isFinite(Number(offered_wage)) || Number(offered_wage) <= 0) {
            return res.status(400).json({
                message: "Invalid offered wage"
            });
        }
        const result = await pool.query(
            `INSERT INTO work_requests
            (farmer_id, worker_id, work_date, work_description, offered_wage, status)
            VALUES ($1, $2, $3, $4, $5, 'pending')
            RETURNING *`,
            [ farmerId,
                worker_id,
                work_date,
                work_description.trim(),
                Number(offered_wage) ]
        );
        return res.status(201).json({
            message: "Work request sent successfully",
            request: result.rows[0]
        });
    } catch (error) {
        console.log("Create work request error:", error.message);
        return res.status(500).json({
            message: "Internal server error"
        });
    }
};
export const getWorkerRequests = async (req, res) => {
    try {
        const userId = req.user.id;
        const result = await pool.query(
            `SELECT
                work_requests.id,
                users.full_name AS farmer_name,
                users.phone AS farmer_phone,
                work_requests.work_date,
                work_requests.work_description,
                work_requests.offered_wage,
                work_requests.status,
                work_requests.created_at
            FROM work_requests
            INNER JOIN worker_profiles
                ON work_requests.worker_id = worker_profiles.id
            INNER JOIN users
                ON work_requests.farmer_id = users.id
            WHERE worker_profiles.user_id = $1
            ORDER BY work_requests.created_at DESC`,
            [userId]
        );
        return res.status(200).json({
            message: "Work requests fetched successfully",
            totalRequests: result.rows.length,
            requests: result.rows
        });
    } catch (error) {
        console.log("Get worker requests error:", error.message);
        return res.status(500).json({
            message: "Internal server error"
        });
    }
};
export const acceptWorkRequest = async (req, res) => {
    const client = await pool.connect();
    try {
        const workerUserId = req.user.id;
        const { requestId } = req.params;
        await client.query("BEGIN");
        // 1. Find the pending request belonging to this worker
        const requestResult = await client.query(
            `SELECT
                wr.id,
                wr.farmer_id,
                wr.worker_id,
                wr.work_date,
                wr.offered_wage
             FROM work_requests wr
             INNER JOIN worker_profiles wp
                ON wr.worker_id = wp.id
             WHERE wr.id = $1
             AND wp.user_id = $2
             AND wr.status = 'pending'
             FOR UPDATE OF wr`,
            [requestId, workerUserId]
        );
        if (requestResult.rows.length === 0) {
            await client.query("ROLLBACK");
            return res.status(404).json({
                message: "Pending request not found"
            });
        }
        const request = requestResult.rows[0];
        // 2. Update request status
        await client.query(
            `UPDATE work_requests
             SET status = 'accepted'
             WHERE id = $1`,
            [requestId]
        );
        // 3. Create confirmed booking
        await client.query(
            `INSERT INTO bookings
            (request_id, farmer_id, worker_id, booking_date, agreed_wage, status)
            VALUES ($1, $2, $3, $4, $5, 'confirmed')`,
            [
                request.id,
                request.farmer_id,
                request.worker_id,
                request.work_date,
                request.offered_wage
            ]
        );
        await client.query(
    `INSERT INTO worker_availability
    (worker_id, available_date, status)
    VALUES ($1, $2, 'unavailable')
    ON CONFLICT (worker_id, available_date)
    DO UPDATE SET status = 'unavailable'`,
    [request.worker_id, request.work_date]
);
        // 4. Save both operations
        await client.query("COMMIT");
        return res.status(200).json({
            message: "Work request accepted successfully"
        });
    } catch (error) {
        await client.query("ROLLBACK");
        console.log("Accept work request error:", error.message);
        if (error.code === "23505") {
            return res.status(409).json({
                message: "You already have a confirmed booking for this date."
            });
        }
        return res.status(500).json({
            message: "Internal server error"
        });
    } finally {
        client.release();
    }
};
export const rejectWorkRequest = async (req, res) => {
    try {
        const workerUserId = req.user.id;
        const { requestId } = req.params;
        const result = await pool.query(
            `UPDATE work_requests AS wr
             SET status = 'rejected'
             FROM worker_profiles AS wp
             WHERE wr.worker_id = wp.id
             AND wp.user_id = $1
             AND wr.id = $2
             AND wr.status = 'pending'
             RETURNING wr.id`,
            [workerUserId, requestId]
        );
        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "Pending request not found"
            });
        }
        return res.status(200).json({
            message: "Work request rejected successfully"
        });
    } catch (error) {
        console.log("Reject work request error:", error.message);
        return res.status(500).json({
            message: "Internal server error"
        });
    }
};