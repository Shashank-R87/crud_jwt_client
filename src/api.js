import axios from "axios";

const api = axios.create({
  baseURL: "https://crud-jwt-api.onrender.com",
  withCredentials: true,
});

let accessToken = null;
export const setToken = (token) => { accessToken = token };

api.interceptors.request.use((config) => {
  if (accessToken) config.headers.Authorization = `Bearer ${accessToken}`;
  return config;
});

api.interceptors.response.use(
  res => res,
  async error => {
    const original = error.config;
    if (error.response?.status === 401 && !original._retry) {
      original._retry = true;
      try {
        const res = await axios.post(
          "https://crud-jwt-api.onrender.com/auth/refresh",
          {},
          { withCredentials: true }
        );
        setToken(res.data.accessToken);
        original.headers.Authorization = `Bearer ${res.data.accessToken}`;
        return api(original);
      } catch (err) {
        alert(err.response?.data?.message || "Session expired")
        window.location.href = "/login";
      }
    }
    return Promise.reject(error);
  }
);

export default api;
