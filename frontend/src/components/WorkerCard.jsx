function WorkerCard({ worker }) {
    return (
        <div className="card shadow-sm mb-3">
            <div className="card-body">
                <h5 className="card-title">
                    {worker.full_name}
                </h5>
                <p className="card-text">
                    <strong>Village:</strong> {worker.village}
                </p>
                <p className="card-text">
                    <strong>Gender:</strong> {worker.gender}
                </p>
                <p className="card-text">
                    <strong>Work Type:</strong> {worker.work_type}
                </p>
                <p className="card-text">
                    <strong>Experience:</strong> {worker.experience} years
                </p>
                <p className="card-text">
                    <strong>Daily Wage:</strong> ₹{worker.daily_wage}
                </p>
                <p className="card-text">
                    {worker.description}
                </p>
            </div>
        </div>
    );
}

export default WorkerCard;
