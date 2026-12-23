import axios from "axios";

const apiUrl = import.meta.env.VITE_API_URL;

// Without a backend address the app runs on built-in sample data.
export const isDemoMode = !apiUrl;

const AxiosService = axios.create({
  baseURL: apiUrl,
  headers: {
    "Content-Type": "application/json",
  },
});

if (isDemoMode) {
  AxiosService.defaults.adapter = async (config) => {
    const { default: demoAdapter } = await import("./demoApi.js");
    return demoAdapter(config);
  };
}

AxiosService.interceptors.request.use((config) => {
  const token = sessionStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default AxiosService;
