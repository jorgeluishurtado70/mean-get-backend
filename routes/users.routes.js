import { Router } from 'express';
import User from '../models/user.model.js';

const router = Router();

// =====================================
// OBTENER TODOS LOS RIESGOS
// =====================================
router.get('/', async (_req, res) => {
  try {
    const riesgos = await User.find().sort({ createdAt: -1 });
    res.json(riesgos);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// =====================================
// CREAR NUEVA EVALUACIÓN DE RIESGO
// =====================================
router.post('/', async (req, res) => {
  try {
    const nuevoRiesgo = await User.create(req.body);
    res.status(201).json(nuevoRiesgo);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// =====================================
// ACTUALIZAR EVALUACIÓN
// =====================================
router.put('/:id', async (req, res) => {
  try {
    const riesgoActualizado = await User.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(riesgoActualizado);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// =====================================
// ELIMINAR EVALUACIÓN
// =====================================
router.delete('/:id', async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: 'Riesgo eliminado correctamente' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;