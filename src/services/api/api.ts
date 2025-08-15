import axios from 'axios';
import { API_URL } from '../../utils/constants';

const api = axios.create({
    withCredentials: true,
    baseURL: API_URL,
});

api.interceptors.response.use(
    res => {
        return res;
    },
    error => {
        return Promise.reject(error);
    },
);

export default api;


