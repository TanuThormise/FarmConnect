import { useState } from 'react';
function WorkerCard({ worker }) {
    const [showProfile, setShowProfile] = useState(false);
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
        </>
    );
    
}

export default WorkerCard;
