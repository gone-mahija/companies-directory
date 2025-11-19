import React, { useEffect, useState } from 'react'
import { getCompanies } from '../services/api';

const useCompanies = () => {
    const [companies, setCompanies]=useState([]);
    const [loading, setLoading]=useState(true);
    const [error, setError] = useState(null);

    useEffect(()=> {
        const load = async () => {
            try {
                const data=await getCompanies();
                await new Promise((resolve) => setTimeout(resolve, 1000));
                setCompanies(data);
                setLoading(false);
                setError(null);
            } catch (err) {
                setError("Failed to load companies");
                setLoading(false);
            }
        };
        load();
    }, []);
  return {companies, loading, error, setCompanies};
}

export default useCompanies