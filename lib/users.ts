// lib/users.ts
export interface Usuario {
  id: number;
  nombre: string;
  apellidoP?: string;
  apellidoM?: string;
  fechaNacimiento?: string;
  password: string;
  email: string;
  telefono?: string;
  bit_status: boolean;
}

// Array en memoria para almacenar usuarios temporalmente
export const usuarios: Usuario[] = [];