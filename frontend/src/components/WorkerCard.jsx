import { useState } from 'react';
import { sendWorkRequest } from "../services/FarmerService.js";
function WorkerCard({ worker, selectedDate }) {
    const [showProfile, setShowProfile] = useState(false);
    const [showRequest, setShowRequest] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [requestData, setRequestData] = useState({
        work_description: "",
        offered_wage: ""
    });
    const handleSubmit = async () => {
        if (
            !requestData.work_description.trim() ||
            !requestData.offered_wage ||
            Number(requestData.offered_wage) <= 0
        ) {
            alert("Please enter a work description and valid wage.");
            return;
        }
        try {
            setSubmitting(true);
            const token = localStorage.getItem("token");
            // Get today's date in local timezone
            const today = new Date();
            const localToday =
                `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
            const workDate = selectedDate || localToday;
            const payload = {
                worker_id: worker.worker_id,
                work_date: workDate,
                work_description: requestData.work_description.trim(),
                offered_wage: Number(requestData.offered_wage)
            };
            const data = await sendWorkRequest(token, payload);
            alert(data.message);
            setShowRequest(false);
            setRequestData({
                work_description: "",
                offered_wage: ""
            });
        } catch (error) {
            alert(error.message);
        } finally {
            setSubmitting(false);
        }
    };
    const handleRequestChange = (e) => {
        const { name, value } = e.target;
        setRequestData({
            ...requestData, [name]: value
        });

    };
    return (
        <>
            <div className="card border-0 shadow-sm rounded-4 h-100 worker-card">
                <div className="card-body p-4">
                    <div className="d-flex justify-content-between align-items-start mb-3">
                        <div>
                            <div className="rounded-circle bg-success-subtle text-success d-flex align-items-center justify-content-center fw-bold mb-3"
                                style={{ width: "55px", height: "55px", fontSize: "22px" }}>
                                {worker.full_name?.charAt(0).toUpperCase()}
                            </div>
                            <h5 className="fw-bold mb-1">
                                {worker.full_name}
                            </h5>
                            <p className="text-muted small mb-0">
                                📍 {worker.village}
                            </p>
                        </div>
                        <span className="badge bg-success-subtle text-success rounded-pill px-3 py-2">
                            Available
                        </span>
                    </div>
                    <hr />
                    <div className="row g-3 mb-3">
                        <div className="col-6">
                            <small className="text-muted">Work Type</small>
                            <p className="fw-semibold mb-0">{worker.work_type}</p>
                        </div>
                        <div className="col-6">
                            <small className="text-muted">Gender</small>
                            <p className="fw-semibold mb-0">{worker.gender}</p>
                        </div>
                        <div className="col-6">
                            <small className="text-muted">Experience</small>
                            <p className="fw-semibold mb-0">
                                {worker.experience} years
                            </p>
                        </div>
                        <div className="col-6">
                            <small className="text-muted">Daily Wage</small>
                            <p className="fw-bold text-success mb-0">
                                ₹{worker.daily_wage}
                            </p>
                        </div>
                    </div>
                    <p className="text-muted small">
                        {worker.description}
                    </p>
                    <div className="d-flex gap-2 mt-4">
                        <button
                            className="btn btn-outline-success flex-fill"
                            onClick={() => setShowProfile(true)}>
                            View Profile
                        </button>
                        <button
                            className="btn btn-success flex-fill"
                            onClick={() => setShowRequest(true)}>
                            Send Request
                        </button>
                    </div>
                </div>
            </div>
            {showProfile && (
                <div
                    className="modal d-block"
                    tabIndex="-1"
                    style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>

                    <div className="modal-dialog">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h5 className="modal-title">
                                    Worker Profile
                                </h5>
                                <button
                                    className="btn-close"
                                    onClick={() => setShowProfile(false)}>
                                </button>
                            </div>

                            <div className="modal-body">
                                <p><strong>Name:</strong> {worker.full_name}</p>
                                <p><strong>Phone:</strong> {worker.phone}</p>
                                <p><strong>Village:</strong> {worker.village}</p>
                                <p><strong>Gender:</strong> {worker.gender}</p>
                                <p><strong>Work Type:</strong> {worker.work_type}</p>
                                <p><strong>Experience:</strong> {worker.experience} years</p>
                                <p><strong>Daily Wage:</strong> ₹{worker.daily_wage}</p>
                                <p><strong>Description:</strong> {worker.description}</p>
                            </div>

                            <div className="modal-footer">
                                <button
                                    className="btn btn-secondary"
                                    onClick={() => setShowProfile(false)}>
                                    Close
                                </button>

                            </div>

                        </div>
                    </div>
                </div>
            )}
            {showRequest && (
                <div
                    className="modal d-block"
                    tabIndex="-1"
                    style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>

                    <div className="modal-dialog">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h5 className="modal-title">Send Work Request</h5>
                                <button
                                    className="btn-close"
                                    onClick={() => setShowRequest(false)}>
                                </button>
                            </div>
                            <div className="modal-body">
                                <div className="mb-3">
                                    <label className="form-label">
                                        Work Description
                                    </label>
                                    <textarea
                                        className="form-control"
                                        name="work_description"
                                        value={requestData.work_description}
                                        onChange={handleRequestChange}
                                        placeholder="Describe the agricultural work"
                                        required />
                                </div>
                                <div className="mb-3">
                                    <label className="form-label">
                                        Offered Daily Wage (₹)
                                    </label>
                                    <input
                                        type="number"
                                        className="form-control"
                                        name="offered_wage"
                                        value={requestData.offered_wage}
                                        onChange={handleRequestChange}
                                        placeholder="Enter daily wage"
                                        min="1"
                                        required />
                                </div>
                            </div>
                            <div className="modal-footer">
                                <button
                                    className="btn btn-secondary"
                                    onClick={() => setShowRequest(false)}>
                                    Cancel
                                </button>
                                <button
                                    className="btn btn-primary"
                                    onClick={handleSubmit}
                                    disabled={submitting}>
                                    {submitting ? "Sending..." : "Submit Request"}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    );

}

export default WorkerCard;
