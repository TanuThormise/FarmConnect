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

export const getWorkerAvailability = async (token) => {
    const response = await fetch("http://localhost:5000/api/workers/availability", {
        method: "GET",
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
    const data = await response.json();
    if (!response.ok) {
        throw new Error(data.message || "failed to fetch worker availability");
    }
    return data;
};
export const updateWorkerAvailability = async (token, status) => {
    const response = await fetch("http://localhost:5000/api/workers/availability", {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ status })
    });
    const data = await response.json();
    if (!response.ok) {
        throw new Error(data.message || "failed to update avalability");
    }
    return data;
};
export const getWorkerRequests = async (token) => {
    const response = await fetch(
        "http://localhost:5000/api/workers/requests",
        {
            method: "GET",
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );
    const data = await response.json();
    if (!response.ok) {
        throw new Error(data.message || "Failed to fetch work requests");
    }
    return data;
};
export const acceptWorkRequest = async (token, requestId) => {
    const response = await fetch(
        `http://localhost:5000/api/workers/requests/${requestId}/accept`,
        {
            method: "PATCH",
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );
    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Failed to accept request");
    }
    return data;
};
export const rejectWorkRequest = async (token, requestId) => {
    const response = await fetch(
        `http://localhost:5000/api/workers/requests/${requestId}/reject`,
        {
            method: "PATCH",
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );
    const data = await response.json();
    if (!response.ok) {
        throw new Error(data.message || "Failed to reject request");
    }
    return data;
};