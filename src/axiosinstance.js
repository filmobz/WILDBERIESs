import axios from 'axios';

const axiosInstance = axios.create({
  baseURL: 'https://68ed114feff9ad3b14047282.mockapi.io/api',
  timeout: 5000,
  headers: {
    'Content-Type': 'application/json',
  },
});

export default axiosInstance;
