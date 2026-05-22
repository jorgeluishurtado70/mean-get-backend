import mongoose from 'mongoose';

const riesgoSchema = new mongoose.Schema(
  {
    proceso: {
      type: String,
      required: true
    },

    responsable: {
      type: String,
      required: true
    },

    probabilidad: {
      type: Number,
      required: true,
      min: 1,
      max: 5
    },

    impacto: {
      type: Number,
      required: true,
      min: 1,
      max: 5
    },

    nivel: {
      type: Number,
      required: true
    },

    clasificacion: {
      type: String,
      required: true
    },

    recomendacion: {
      type: String,
      required: true
    }
  },
  {
    timestamps: true
  }
);

// 🔥 Nombre correcto del modelo
export default mongoose.model('Riesgo', riesgoSchema);