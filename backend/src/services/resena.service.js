const resenaRepository = require('../repositories/resena.repository');

class ResenaService {
  async getAll() {
    return await resenaRepository.findAll();
  }

  async getByUser(usuarioId) {
    return await resenaRepository.findByUsuario(usuarioId);
  }

  async create(resenaData, usuarioId) {
    if (!resenaData.calificacion || resenaData.calificacion < 1 || resenaData.calificacion > 5) {
      const error = new Error('La calificación debe estar entre 1 y 5');
      error.statusCode = 400;
      throw error;
    }

    if (!resenaData.fechaVisita) {
      const error = new Error('La fecha de visita es obligatoria');
      error.statusCode = 400;
      throw error;
    }

    if (!resenaData.observaciones || resenaData.observaciones.length > 500) {
      const error = new Error('Las observaciones son obligatorias y no pueden exceder 500 caracteres');
      error.statusCode = 400;
      throw error;
    }

    return await resenaRepository.create({
      ...resenaData,
      usuario: usuarioId
    });
  }

  async update(id, resenaData, usuarioId) {
    const resena = await resenaRepository.findById(id);
    if (!resena) {
      const error = new Error('Reseña no encontrada');
      error.statusCode = 404;
      throw error;
    }

    if (resena.usuario._id.toString() !== usuarioId.toString()) {
      const error = new Error('No tienes permiso para modificar esta reseña');
      error.statusCode = 403;
      throw error;
    }

    if (resenaData.calificacion && (resenaData.calificacion < 1 || resenaData.calificacion > 5)) {
      const error = new Error('La calificación debe estar entre 1 y 5');
      error.statusCode = 400;
      throw error;
    }

    if (resenaData.observaciones && resenaData.observaciones.length > 500) {
      const error = new Error('Las observaciones no pueden exceder 500 caracteres');
      error.statusCode = 400;
      throw error;
    }

    return await resenaRepository.update(id, resenaData);
  }

  async delete(id, usuarioId) {
    const resena = await resenaRepository.findById(id);
    if (!resena) {
      const error = new Error('Reseña no encontrada');
      error.statusCode = 404;
      throw error;
    }

    if (resena.usuario._id.toString() !== usuarioId.toString()) {
      const error = new Error('No tienes permiso para modificar esta reseña');
      error.statusCode = 403;
      throw error;
    }

    return await resenaRepository.delete(id);
  }
}

module.exports = new ResenaService();
