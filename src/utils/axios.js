const baseUrl = import.meta.env.VITE_BASE_URL;
import axios from "axios";

export const api = axios.create({
  baseURL: baseUrl,
});
