import axios from 'axios';

const BASE = import.meta.env.VITE_API_BASE || 'http://localhost:5000/api';

export const axiosInstance = axios.create({
  baseURL: BASE,
  timeout: 10000,
});

export default async function makeRequest({ method = 'get', url, data = null, params = null, headers = {} }){
  const res = await axiosInstance.request({ method, url, data, params, headers });
  return res;
}
