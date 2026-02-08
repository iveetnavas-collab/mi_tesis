import express from 'express';
const router = express.Router();
import Evaluacion from '../models/Evaluacion.js'; // Asegúrate de tener el modelo creado

// RF 23: Crear evaluación periódica
router.post('/', async (req, res) => {
    try {
        const nuevaEval = await Evaluacion.create(req.body);
        res.status(201).json(nuevaEval);
    } catch (error) {
        res.status(500).json({ error: "Error al crear la evaluación" });
    }
});

// RF 24: Leer evaluaciones de un estudiante específico
router.get('/estudiante/:id', async (req, res) => {
    try {
        const evaluaciones = await Evaluacion.findAll({
            where: { estudianteId: req.params.id },
            order: [['fecha', 'DESC']]
        });
        res.json(evaluaciones);
    } catch (error) {
        res.status(500).json({ error: "Error al obtener evaluaciones" });
    }
});

// RF 26: Eliminar evaluación
router.delete('/:id', async (req, res) => {
    try {
        await Evaluacion.destroy({ where: { id: req.params.id } });
        res.json({ mensaje: "Evaluación eliminada correctamente" });
    } catch (error) {
        res.status(500).json({ error: "Error al eliminar" });
    }
});

export default router;