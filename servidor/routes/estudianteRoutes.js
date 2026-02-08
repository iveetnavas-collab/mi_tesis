import express from 'express';
import Estudiante from '../models/Estudiante.js';


const router = express.Router();

router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    
    // findByPk es el método de Sequelize para buscar por Primary Key (ID)
    const estudiante = await Estudiante.findByPk(id);

    if (!estudiante) {
      return res.status(404).json({ mensaje: "Estudiante no encontrado en la base de datos" });
    }

    return res.json(estudiante);
  } catch (error) {
    console.error("Error en el servidor:", error);
    return res.status(500).json({ mensaje: "Error interno del servidor" });
  }
});
// 1. Ruta para GUARDAR un estudiante (POST)
router.post('/', async (req, res) => {
    try {
        // Convertir strings vacíos a null para que se guarden correctamente
        const datosLimpios = {};
        for (let key in req.body) {
            datosLimpios[key] = req.body[key] === '' ? null : req.body[key];
        }
        
        const nuevoEstudiante = await Estudiante.create(datosLimpios);
        res.status(201).json(nuevoEstudiante);
    } catch (error) {
        console.error('Error al guardar:', error);
        res.status(500).json({ error: 'Error al guardar el estudiante', detalles: error.message });
    }
});

// 2. Ruta para OBTENER todos los estudiantes (GET)
router.get('/', async (req, res) => {
    try {
        const estudiantes = await Estudiante.findAll();
        res.json(estudiantes);
    } catch (error) {
        console.error("Error al obtener estudiantes:", error);
        res.status(500).json({ mensaje: "Error en el servidor" });
    }
});
// RF 4: Actualizar Estudiante
router.put('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        // Convertir strings vacíos a null para mantener consistencia con POST
        const datosLimpios = {};
        for (let key in req.body) {
            datosLimpios[key] = req.body[key] === '' ? null : req.body[key];
        }
        await Estudiante.update(datosLimpios, { where: { id: id } });
        res.json({ mensaje: "Expediente actualizado correctamente" });
    } catch (error) {
        res.status(500).json({ error: "Error al actualizar" });
    }
});
// RF 5: Eliminar Estudiante
router.delete('/:id', async (req, res) => {
    try {
        const id = req.params.id;
        await Estudiante.destroy({ where: { id: id } });
        res.json({ mensaje: "Estudiante eliminado correctamente" });
    } catch (error) {
        res.status(500).json({ error: "Error al eliminar" });
    }
});
// RF 9: Actualizar estudiante
// RF 10: Eliminar estudiante
router.delete('/:id', async (req, res) => {
    try {
        const id = req.params.id;
        await Estudiante.destroy({ where: { id: id } });
        res.json({ mensaje: "Estudiante eliminado correctamente" });
    } catch (error) { res.status(500).json({ error: error.message }); }
});
export default router;