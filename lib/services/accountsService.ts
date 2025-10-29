// lib/services/accountsService.ts
import axios from "axios";

const api = axios.create({
  baseURL: "/api/accounts",
});

export const registerUser = (data: {
  nombre: string;
  apellidoP: string;
  apellidoM: string;
  fechaNacimiento: string;
  correo: string;
  contraseña: string;
  telefono: string;
}) => {
  return api.post("/register", data);
};

export const loginUser = (data: { correo: string; contraseña: string }) => {
  return api.post("/login", data);
};