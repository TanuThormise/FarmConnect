const API_URL = import.meta.env.VITE_API_URL;
export const getAvailableWorkers = async (token, filters = {}) => {
    const queryParams = new URLSearchParams;
    if (filters.date) {
        queryParams.append("date", filters.date);
    }
    if (filters.village) {
        queryParams.append("village", filters.village);
    }
    if (filters.gender && filters.gender !== "Both") {
        queryParams.append("gender", filters.gender);
    }

    if (filters.work_type) {
        queryParams.append("work_type", filters.work_type);
    }
    const response = await fetch(`${API_URL}/api/workers/search?${queryParams.toString()}`, {
        method: "GET",
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
    const data = await response.json();
    if (!response.ok) {
        throw new Error(data.message || "failed to fetch workers for search");
    }
    return data;

}
export const sendWorkRequest = async (token, requestData) => {
    const response = await fetch(
        `${API_URL}/api/workers/requests`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`
            },
            body: JSON.stringify(requestData)
        }
    );
    const data = await response.json();
    if (!response.ok) {
        throw new Error(data.message || "Failed to send work request");
    }
    return data;
};
export const getFarmerRequests = async (token) => {
    const response = await fetch(
        `${API_URL}/api/farmers/requests`,
        {
            method: "GET",
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );
    const data = await response.json();
    if (!response.ok) {
        throw new Error(data.message || "Failed to fetch requests");
    }
    return data;
};