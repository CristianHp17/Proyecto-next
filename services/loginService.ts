// services/loginService.ts
import { api } from "./api";
export const loginUser = (email: string) => api.get(`/login?email=${email}`);