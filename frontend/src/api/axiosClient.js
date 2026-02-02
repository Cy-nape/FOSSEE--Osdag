import axios from 'axios';

const axiosClient = axios.create({
    baseURL: '/api', // Proxy handles redirection to localhost:8000
    headers: {
        'Content-Type': 'application/json',
    },
});

export default axiosClient;
