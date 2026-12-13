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
            <div className="card shadow-sm mb-3">
                <div className="card-body">
                    <h5 className="card-title">
                        {worker.full_name}
                    </h5>
                    <p><strong>Village:</strong> {worker.village}</p>
                    <p><strong>Gender:</strong> {worker.gender}</p>
                    <p><strong>Work Type:</strong> {worker.work_type}</p>
                    <p><strong>Experience:</strong> {worker.experience} years</p>
                    <p><strong>Daily Wage:</strong> ₹{worker.daily_wage}</p>
                    <p>{worker.description}</p>
                    <button
                        className="btn btn-success"
                        onClick={() => setShowProfile(true)}>

                        View Profile
                    </button>
                    <button className="btn btn-success m-2" onClick={() => setShowRequest(true)}>
                        Send Request
                    </button>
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
