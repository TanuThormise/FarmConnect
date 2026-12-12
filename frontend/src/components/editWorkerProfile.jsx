import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {getWorkerProfile,updateWorkerProfile}  from "../services/WorkerServices.js";
function EditWorkerProfile() {
    const [worker, setWorker] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [saving, setSaving] = useState(false);
    const [success, setSuccess] = useState("");
    const [formData, setFormData] = useState({
        village: "",
        work_type: "",
        experience: "",
        daily_wage: "",
        description: ""
    });
    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            setSaving(true);
            setError("");
            setSuccess("");
            const token = localStorage.getItem("token");
            const updatedData = {
                ...formData,
                experience: Number(formData.experience),
                daily_wage: Number(formData.daily_wage)
            };
            await updateWorkerProfile(token, updatedData);
            setSuccess("Profile updated successfully!");
        } catch (error) {
            setError(error.message);
        } finally {
            setSaving(false);
        }
    };
    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const token = localStorage.getItem("token");
                const data = await getWorkerProfile(token);
                setWorker(data);
                setFormData({
                    village: data.village || "",
                    work_type: data.work_type || "",
                    experience: data.experience ?? 0,
                    daily_wage: data.daily_wage ?? "",
                    description: data.description || ""
                });
            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        }
        fetchProfile();
    }, []);
    if (loading) {
        return <p>Loading profile...</p>;
    }
    if (error) {
        return <p className="text-danger">{error}</p>;
    }
    return (
        <form onSubmit={handleSubmit}>
            <div className="container mt-4">
                <div className="mb-3">
                    <label className="form-label">Village</label>
                    <input
                        type="text"
                        className="form-control"
                        value={formData.village}
                        onChange={(e) =>
                            setFormData({
                                ...formData,
                                village: e.target.value
                            })} />
                </div>
                <div className="mb-3">
                    <label className="form-label"> Work Type</label>
                    <input
                        type="text"
                        className="form-control"
                        value={formData.work_type}
                        onChange={(e) =>
                            setFormData({
                                ...formData,
                                work_type: e.target.value
                            })} />
                </div>
                <div className="mb-3">
                    <label className="form-label"> Experience</label>
                    <input
                        type="Number"
                        className="form-control"
                        value={formData.experience}
                        onChange={(e) =>
                            setFormData({
                                ...formData,
                                experience: e.target.value
                            })} />
                </div>
                <div className="mb-3">
                    <label className="form-label"> Daily Wage</label>
                    <input
                        type="Number"
                        className="form-control"
                        value={formData.daily_wage}
                        onChange={(e) =>
                            setFormData({
                                ...formData,
                                daily_wage: e.target.value
                            })} />
                </div>
                <div className="mb-3">
                    <label className="form-label"> Description</label>
                    <input
                        type="textarea"
                        className="form-control"
                        value={formData.description}
                        onChange={(e) =>
                            setFormData({
                                ...formData,
                                description: e.target.value
                            })} />
                </div> </div>
            <button
                type="submit"
                className="btn btn-success"
                disabled={saving}>
                {saving ? "Saving..." : "Save Changes"}
            </button>
        </form>
    )
};
export default EditWorkerProfile;