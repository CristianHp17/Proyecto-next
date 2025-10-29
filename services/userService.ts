import { supabase } from './supabaseClient';

// 🔹 Registrar usuario
export async function registerUser(userData: {
  nombre: string;
  apellido_paterno: string;
  apellido_materno: string;
  correo: string;
  telefono?: string;
  contrasena: string;
  fecha_nacimiento?: string; // formato YYYY-MM-DD
}) {
  const { data, error } = await supabase.from('users').insert([userData]);
  if (error) {
    console.error('Error al registrar usuario:', error);
    throw new Error(error.message);
  }
  return data;
}

// 🔹 Iniciar sesión (correo + contraseña)
export async function loginUser(correo: string, contrasena: string) {
  const { data, error } = await supabase
    .from('users')
    .select('*')
    .eq('correo', correo)
    .eq('contrasena', contrasena)
    .eq('estado_bit', true)
    .single();

  if (error || !data) {
    console.error('Error al iniciar sesión:', error);
    throw new Error('Correo o contraseña incorrectos, o usuario inactivo.');
  }

  // Guardar sesión en localStorage
  localStorage.setItem('currentUser', JSON.stringify(data));

  return data;
}

// 🔹 Obtener usuario actual
export function getCurrentUser() {
  const user = localStorage.getItem('currentUser');
  return user ? JSON.parse(user) : null;
}

// 🔹 Cerrar sesión
export function logoutUser() {
  localStorage.removeItem('currentUser');
}

// 🔹 Actualizar datos del usuario
export async function updateUser(correo: string, updates: any) {
  const { data, error } = await supabase
    .from('users')
    .update(updates)
    .eq('correo', correo);
  if (error) {
    console.error('Error al actualizar datos:', error);
    throw new Error(error.message);
  }
  return data;
}

// 🔹 Actualizar contraseña
export async function updatePassword(correo: string, nuevaContrasena: string) {
  const { data, error } = await supabase
    .from('users')
    .update({ contrasena: nuevaContrasena })
    .eq('correo', correo);
  if (error) {
    console.error('Error al actualizar contraseña:', error);
    throw new Error(error.message);
  }
  return data;
}

// 🔹 Eliminar (soft delete)
export async function deleteUser(correo: string) {
  const { data, error } = await supabase
    .from('users')
    .update({ estado_bit: false })
    .eq('correo', correo);
  if (error) {
    console.error('Error al eliminar usuario:', error);
    throw new Error(error.message);
  }
  return data;
}