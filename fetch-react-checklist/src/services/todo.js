import fetchApi from "./api"

const getTodo = () => {
    console.log("In Todod Function");
    return fetchApi('/todos');
}

export default getTodo;