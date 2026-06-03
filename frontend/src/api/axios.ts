import axios from "axios";

const api = axios.create({
  baseURL: "https://campus-resource-booking-system-3ytt.onrender.com/api",
});

export default api;
