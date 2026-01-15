/**
 * ============================================
 * AUTHSERVICE.JS - SERVICIO DE AUTENTICACIÓN
 * ============================================
 * 
 * Maneja toda la lógica de login.
 * Comunica con el backend en la ruta POST /auth/login
 * 
 * RESPONSABILIDADES:
 * - Enviar credenciales al backend
 * - Recibir y almacenar JWT
 * - Manejar errores de autenticación
 */

const AUTH_URL = "http://localhost:3000/auth/login";

/**
 * FUNCIÓN: login()
 * 
 * Autentica un usuario con email y contraseña
 * 
 * @param {Object} credentials - { email, password }
 * @returns {Object} { token, user } - Datos del usuario + JWT
 * @throws {Error} Si las credenciales son inválidas
 * 
 * PROCESO:
 * 1. POST a /auth/login con credenciales
 * 2. Backend verifica en BD
 * 3. Si es válido → devuelve JWT + datos usuario
 * 4. Frontend guarda JWT en localStorage
 * 5. Todas las peticiones futuras incluyen este JWT
 */
export async function login(credentials) {
  console.log("[AUTH] Iniciando login con email:", credentials.email);
  
  const res = await fetch(AUTH_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(credentials), // { email, password }
  });
  
  const data = await res.json();
  
  if (!res.ok) {
    console.error("[AUTH] Error de login:", data?.error);
    throw new Error(data?.error || 'Login failed');
  }
  
  // Guardar JWT en localStorage para futuras peticiones
  localStorage.setItem('auth_token', data.token);
  console.log("[AUTH] Login exitoso. Token guardado.");
  
  return data; // { token, user: { id, email, nombre } }
}