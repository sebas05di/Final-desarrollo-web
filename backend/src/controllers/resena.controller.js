const resenaService = require('../services/resena.service');

class ResenaController {
  async getAll(req, res, next) {
    try {
      const resenas = await resenaService.getAll();
      res.json(resenas);
    } catch (error) {
      next(error);
    }
  }

  async getMias(req, res, next) {
    try {
      const resenas = await resenaService.getByUser(req.user._id);
      res.json(resenas);
    } catch (error) {
      next(error);
    }
  }

  async create(req, res, next) {
    try {
      const resena = await resenaService.create(req.body, req.user._id);
      res.status(201).json(resena);
    } catch (error) {
      next(error);
    }
  }

  async update(req, res, next) {
    try {
      const resena = await resenaService.update(req.params.id, req.body, req.user._id);
      res.json(resena);
    } catch (error) {
      next(error);
    }
  }

  async delete(req, res, next) {
    try {
      await resenaService.delete(req.params.id, req.user._id);
      res.json({ mensaje: 'Reseña eliminada correctamente' });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new ResenaController();
