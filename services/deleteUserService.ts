// services/deleteUserService.ts
import { api } from "./api";
export const deleteUser = (email: string) => api.delete("/deleteUser", { data: { email } });