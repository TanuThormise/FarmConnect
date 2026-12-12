import "./WorkerProfile.css";
function WorkerProfile({worker}){
  if (!worker) {
        return <p>Loading worker profile...</p>;
    }
  return(
    <div className="card worker-profile-card border-0 shadow-sm">
        <div className="card-body p-4">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h5 className="fw-bold mb-0">My Profile</h5>
                <span className="badge rounded-pill bg-success-subtle text-success">
                    Worker
                </span>
            </div>
            <div  className="d-flex align-items-center gap-3 mb-4">
                <div className="worker-avatar">
                    {worker.full_name?.charAt(0).toUpperCase()}
                </div>
                <div >
                    <h5 className="fw-bold mb-1">{worker.full_name}</h5>
                    <p className="text-muted mb-0 small">{worker.village}</p>
            </div>
        </div>
        <hr/><div className="row g-3">
        <div className="col-6">
            <small className="text-muted">Work Type</small>
            <p className="fw-semibold">{worker.work_type}</p>
        </div>
        <div className="col-6">
            <small className="text-muted">Experience</small>
            <p className="fw-semibold">{worker.experience ?? 0} years</p>
        </div>
        <div className="col-6">
            <small className="text-muted">Daily Wage</small>
            <p className="fw-semibold">{worker.daily_wage}</p>
        </div>
        <div className="col-6">
            <small className="text-muted">Gender</small>
            <p className="fw-semibold">{worker.gender || "-"}</p>
        </div>
        </div>
        <hr/>
        <div className="mb-3">
            <small className="text-muted">Email</small>
            <p>{worker.email}</p>
        </div>
        <div className="mb-3">
            <small className="text-muted">Phone</small>
            <p>{worker.phone}</p>
        </div>
        <div className="mb-3">
            <small className="text-muted">About Me</small>
            <p>{worker.description || "No description added yet"}</p>
        </div>
    </div>
    </div>
  );
}
export default WorkerProfile;