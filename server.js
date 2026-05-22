import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import morgan from 'morgan';
import dotenv from 'dotenv';

import usersRouter from './routes/users.routes.js';

dotenv.config();

const app = express();

// ==============================
// MIDDLEWARES
// ==============================
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// ==============================
// RUTAS API
// ==============================
app.use('/api/users', usersRouter);

// Ruta principal (para pruebas)
app.get('/', (_req, res) => {
  res.send('API Evaluador de Riesgo Operativo funcionando');
});

// ==============================
// CONEXIÓN MONGODB
// ==============================
const PORT = process.env.PORT || 4000;

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('✅ MongoDB conectado');

    app.listen(PORT, () => {
      console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('❌ Error MongoDB:', err.message);
  });