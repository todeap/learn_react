import { useState, useEffect } from "react";

const fetchDataByHook = (fetchAPI) => {
    console.log("Enter into hook");
    const [data, setData] = useState([]);
    const [isLoading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchEffect = async () => {
            try {
                console.log("Calling fetchAPI");
                const response = await fetchAPI();
                console.log("Response: ", response);
                setData(response);
            } catch(exception) {
                setError(exception);
                console.log("Getting error while fetching API", exception);
            } finally {
                setLoading(false);
            }
        } 
        fetchEffect();
    },[fetchAPI]);
    return {
        data,
        isLoading,
        error
    }
}

export default fetchDataByHook;