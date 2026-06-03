const Resena = require('../models/resena.model');

class ResenaRepository {
  async findAll() {
    return await Resena.find().populate('usuario', 'nombre email').sort({ createdAt: -1 });
  }

  async findByUsuario(usuarioId) {
    return await Resena.find({ usuario: usuarioId }).populate('usuario', 'nombre email').sort({ createdAt: -1 });
  }

  async findById(id) {
    return await Resena.findById(id).populate('usuario', 'nombre email');
  }

  async create(resenaData) {
    const resena = new Resena(resenaData);
    return await resena.save();
  }

  async update(id, resenaData) {
    return await Resena.findByIdAndUpdate(id, resenaData, { new: true, runValidators: true }).populate('usuario', 'nombre email');
  }

  async delete(id) {
    return await Resena.findByIdAndDelete(id);
  }
}

module.exports = new ResenaRepository();
