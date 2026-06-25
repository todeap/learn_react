
const BASE_URL = "https://jsonplaceholder.typicode.com";

const fetchApi = async (api, options = {}) => {
    const requestConfigs = {
        ...options,
        headers : {
            "Content-Type" : "application/json",
            ...options.headers,
        }
    };
    const url = `${BASE_URL}${api}`;
    

    try {
        const response = await fetch(url, requestConfigs);
        return response.json();
    } catch(error) {
        console.log("Failed to fetch data:", error);
        throw new Error(`Failed to fetch data, exception occure`);
    }

    return {};


}

export default fetchApi;