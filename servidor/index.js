import express from 'express';
import cors from 'cors';
import db from './db.js';


import estudianteRoutes from './routes/estudianteRoutes.js';
import usuarioRoutes from './routes/usuarioRoutes.js';
import grupoRoutes from './routes/grupoRoutes.js'; 
import docenteRoutes from './routes/docenteRoutes.js';
import historialRoutes from './routes/historialRoutes.js';
import evaluacionRoutes from './routes/evaluacionRouters.js';
import tallerroutes from './routes/tallerRoutes.js';
import escuelaFamiliarRoutes from './routes/escuelaFamiliarRoutes.js';
import instrumentoIdeaRoutes from './routes/instrumentoIdeaRoutes.js'; 

// Importación de modelos para sincronización
import './models/Usuario.js';
import './models/Historial.js';
import './models/Taller.js';
import './models/InstrumentoIdea.js';
import './models/Estudiante.js';
import './models/Evaluacion.js';
import './models/Grupo.js';
import './models/Docente.js';
import './models/EscuelaFamiliar.js';
import './models/Incidencia.js';

import Estudiante from './models/Estudiante.js';
import InstrumentoIdea from './models/InstrumentoIdea.js';
import Usuario from './models/Usuario.js';
const app = express();
app.use(cors());
app.use(express.json());

// Sincronización de la base de datos
// 'alter: true' ajusta las columnas sin borrar datos existentes
db.sync({ alter: true })
  .then(() => console.log('Base de datos sincronizada y actualizada ✅'))
  .catch(err => console.error('Error al sincronizar base de datos:', err));

// --- USO DE LAS RUTAS (API) ---
app.use('/api/estudiantes', estudianteRoutes);
app.use('/api/usuarios', usuarioRoutes);
app.use('/api/grupos', grupoRoutes);
app.use('/api/docentes', docenteRoutes);
app.use('/api/historial', historialRoutes);
app.use('/api/evaluaciones', evaluacionRoutes);
app.use('/api/talleres', tallerroutes);
app.use(`/api/escuela-familiar`, escuelaFamiliarRoutes);
app.use('/api/instrumento-idea', instrumentoIdeaRoutes);


// Verificación de conexión a PostgreSQL
try {
    await db.authenticate();
    console.log('Conexión a PostgreSQL establecida correctamente. 🐘');
} catch (error) {
    console.error('Error de conexión a la base de datos:', error);
}

const PORT = 5000;
app.listen(PORT, () => {
    console.log(`Servidor corriendo en puerto ${PORT} 🚀`);
});