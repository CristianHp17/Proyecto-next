// services/updateUserService.ts
import { api } from "./api";
export const updateUser = (data: any) => api.put("/updateUser", data);