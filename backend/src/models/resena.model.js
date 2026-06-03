const mongoose = require('mongoose');

const resenaSchema = new mongoose.Schema({
  nombreRestaurante: {
    type: String,
    default: 'Asados el Ángel'
  },
  calificacion: {
    type: Number,
    required: [true, 'La calificación es obligatoria'],
    min: [1, 'La calificación mínima es 1'],
    max: [5, 'La calificación máxima es 5']
  },
  fechaVisita: {
    type: Date,
    required: [true, 'La fecha de visita es obligatoria']
  },
  observaciones: {
    type: String,
    required: [true, 'Las observaciones son obligatorias'],
    maxlength: [500, 'Las observaciones no pueden exceder 500 caracteres']
  },
  usuario: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Resena', resenaSchema);
