import axios from 'axios'; import {useAuth} from '../store/auth.js';
export const api=axios.create({baseURL:import.meta.env.VITE_API_URL||'http://localhost:5000/api'});
api.interceptors.request.use(config=>{const token=useAuth.getState().token;if(token)config.headers.Authorization='Bearer '+token;return config;});
api.interceptors.response.use(r=>r,e=>Promise.reject(e.response?.data?.message||e.message||'Request failed'));
