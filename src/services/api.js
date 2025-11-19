// const BASE_URL = "http://localhost:5000";

export const getCompanies=async () => {
    try {
        const res = await fetch('/companies.json');
        const data = await res.json();
        return data.companies;
    } catch(error) {
        console.error("Error fetching companies : ", error);
        return [];
    }
};