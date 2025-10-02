import axios from "axios";

const axiosClient = axios.create({
  baseURL: "/api",
  headers: { "Content-Type": "application/json", "Cache-Control": "no-cache" },
});

export default axiosClient;
