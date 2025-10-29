// services/registerService.ts
import { api } from "./api";
export const registerUser = (data: any) => api.post("/register", data);