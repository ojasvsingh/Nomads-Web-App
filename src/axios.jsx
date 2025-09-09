import axios from "axios";


//creates a base url
export const makeRequest = axios.create({
    baseURL:"http://localhost:8800/api/",
    withCredentials:true,
});

