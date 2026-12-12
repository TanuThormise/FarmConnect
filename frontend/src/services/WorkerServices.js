export const getWorkerProfile = async (token) => {
    const response = await fetch("http://localhost:5000/api/workers/profile", {
        method: "GET",
        headers: {
            Authorization: `Bearer ${token}`
        }
    }
    );
    const data = await response.json();
    if (!response.ok) {
        throw new Error(data.message || "Failed to fetch worker profile");
    }
    return data.worker;
};
export const updateWorkerProfile = async (token, formData) => {
    const response = await fetch("http://localhost:5000/api/workers/profile", {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(formData)
    });
    const data = await response.json();
    if (!response.ok) {
        throw new Error(data.message || "Failed to update profile");
    }
    return data;
};

