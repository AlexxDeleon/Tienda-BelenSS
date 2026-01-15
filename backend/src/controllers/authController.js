/**
 * ============================================
 * AUTHCONTROLLER.JS - LÓGICA DE AUTENTICACIÓN
 * ============================================
 * 
 * Maneja el login de usuarios.
 * Valida credenciales contra la BD.
 * Genera y devuelve JWT.
 * 
 * JWT (JSON Web Token):
 * - Token de autenticación
 * - Firmado con SECRET
 * - Válido por 8 horas
 * - El frontend lo envía en cada petición para autorización
 */

const db = require('../db/connection');
const jwt = require('jsonwebtoken');

// Clave para firmar JWT
// IMPORTANTE: En producción, usar variable de entorno segura
const SECRET = process.env.JWT_SECRET || 'dev_secret';

/**
 * FUNCIÓN: login()
 * 
 * Autentica un usuario con email y contraseña
 * 
 * FLUJO:
 * 1. Extrae email y password del body de la petición
 * 2. Valida que ambos estén presentes
 * 3. Busca usuario en BD por email
 * 4. Compara contraseña (coinciden o no)
 * 5. Si es válido → Genera JWT y lo devuelve
 * 6. Si es inválido → Devuelve error 401
 * 
 * JWT incluye: id, email, nombre (estos datos se leen en el frontend)
 * 
 * @param {Object} req.body - { email, password }
 * @returns {Object} { token, user }
 * @throws 400 si faltan parámetros
 * @throws 401 si credenciales son inválidas
 * @throws 500 si hay error en BD
 */
exports.login = (req, res) => {
  const { email, password } = req.body || {};
  
  // Validar que ambos campos existan
  if (!email || !password) {
    return res.status(400).json({ error: 'email y password son requeridos' });
  }

  // Buscar usuario en BD
  db.query('SELECT * FROM users WHERE email = ?', [email], (err, results) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    
    // Usuario no existe
    if (!results.length) {
      return res.status(401).json({ error: 'Credenciales inválidas' });
    }
    
    const user = results[0];
    
    // Contraseña incorrecta
    // NOTA: En producción usar bcrypt para comparar contraseñas hasheadas
    if (user.password !== password) {
      return res.status(401).json({ error: 'Credenciales inválidas' });
    }

    // Credenciales válidas → Generar JWT
    const token = jwt.sign(
      { id: user.id, email: user.email, nombre: user.nombre }, // Payload
      SECRET, // Clave firma
      { expiresIn: '8h' } // Expira en 8 horas
    );
    
    // Devolver token + datos usuario
    res.json({
      token,
      user: { id: user.id, email: user.email, nombre: user.nombre }
    });
  });
};