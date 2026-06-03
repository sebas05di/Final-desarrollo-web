const jwt = require('jsonwebtoken');
const userRepository = require('../repositories/user.repository');

class AuthService {
  generateToken(userId) {
    return jwt.sign({ id: userId }, process.env.JWT_SECRET, { expiresIn: '7d' });
  }

  async register({ nombre, email, password }) {
    const existingUser = await userRepository.findByEmail(email);
    if (existingUser) {
      const error = new Error('El email ya está registrado');
      error.statusCode = 400;
      throw error;
    }

    if (!password || password.length < 8) {
      const error = new Error('La contraseña debe tener al menos 8 caracteres');
      error.statusCode = 400;
      throw error;
    }

    const user = await userRepository.create({ nombre, email, password });
    const token = this.generateToken(user._id);

    return {
      token,
      user: {
        _id: user._id,
        nombre: user.nombre,
        email: user.email
      }
    };
  }

  async login({ email, password }) {
    const user = await userRepository.findByEmail(email);
    if (!user) {
      const error = new Error('Credenciales inválidas');
      error.statusCode = 401;
      throw error;
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      const error = new Error('Credenciales inválidas');
      error.statusCode = 401;
      throw error;
    }

    const token = this.generateToken(user._id);

    return {
      token,
      user: {
        _id: user._id,
        nombre: user.nombre,
        email: user.email
      }
    };
  }

  async getCurrentUser(userId) {
    const user = await userRepository.findById(userId);
    if (!user) {
      const error = new Error('Usuario no encontrado');
      error.statusCode = 404;
      throw error;
    }
    return { _id: user._id, nombre: user.nombre, email: user.email };
  }
}

module.exports = new AuthService();
