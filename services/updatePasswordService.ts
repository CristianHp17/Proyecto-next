// services/updatePasswordService.ts
import { api } from "./api";
export const updatePassword = (data: any) => api.put("/updatePassword", data);