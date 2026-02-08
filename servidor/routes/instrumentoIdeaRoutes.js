import express from 'express';
import InstrumentoIdea from '../models/InstrumentoIdea.js';

const router = express.Router();

/**
 * RF 50: Crear PEI (Instrumento IDEA)
 * Guarda una nueva evaluación completa de un alumno
 */
router.post('/', async (req, res) => {
    try {
        const { estudianteId, fecha, puntuaciones, puntajeTotal, observaciones } = req.body;
        
        const nuevaEvaluacion = await InstrumentoIdea.create({
            estudianteId,
            fecha,
            puntuaciones,
            puntajeTotal,
            observaciones
        });

        res.status(201).json({
            mensaje: "Evaluación guardada exitosamente",
            data: nuevaEvaluacion
        });
    } catch (error) {
        console.error('Error al crear evaluación IDEA:', error);
        res.status(400).json({ error: 'No se pudo guardar la evaluación' });
    }
});

/**
 * RF 51: Consultar PEI
 * Obtiene todas las evaluaciones de un estudiante específico
 */
router.get('/estudiante/:estudianteId', async (req, res) => {
    try {
        const historial = await InstrumentoIdea.findAll({
            where: { estudianteId: req.params.estudianteId },
            order: [['fecha', 'DESC']] // De la más reciente a la más antigua
        });
        res.json(historial);
    } catch (error) {
        res.status(500).json({ error: 'Error al obtener el historial' });
    }
});

/**
 * RF 52: Actualizar/Borrar PEI
 * Permite eliminar una evaluación (solo admin usualmente)
 */
router.delete('/:id', async (req, res) => {
    try {
        const resultado = await InstrumentoIdea.destroy({
            where: { id: req.params.id }
        });
        
        if (resultado) {
            res.json({ mensaje: "Evaluación eliminada correctamente" });
        } else {
            res.status(404).json({ error: "Evaluación no encontrada" });
        }
    } catch (error) {
        res.status(500).json({ error: "Error al eliminar" });
    }
});

export default router;