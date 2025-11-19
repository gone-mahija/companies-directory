const BASE_URL = "http://localhost:5000";

export const getCompanies=async () => {
    try {
        const res=await fetch(`${BASE_URL}/companies`);
        return await res.json();
    } catch(error) {
        console.error("Error fetching companies : ", error);
        return [];
    }
};