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
    const response = await fetch(`http://localhost:5000/api/workers/search?${queryParams.toString()}`, {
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