import express from 'express';
const router = express.Router();
import Historial from '../models/Historial.js';

// RF 19: Crear registro
router.post('/', async (req, res) => {
    try {
        const nuevo = await Historial.create(req.body);
        res.json(nuevo);
    } catch (error) { res.status(500).json({ error: error.message }); }
});

// RF 20: Leer historial de un estudiante específico
router.get('/estudiante/:id', async (req, res) => {
    try {
        const registros = await Historial.findAll({ 
            where: { estudianteId: req.params.id },
            order: [['fecha', 'DESC']]
        });
        res.json(registros);
    } catch (error) { res.status(500).json({ error: error.message }); }
});

// RF 21: Actualizar registro
router.put('/:id', async (req, res) => {
    try {
        await Historial.update(req.body, { where: { id: req.params.id } });
        res.json({ message: "Registro actualizado" });
    } catch (error) { res.status(500).json({ error: error.message }); }
});

// RF 22: Eliminar registro
router.delete('/:id', async (req, res) => {
    try {
        await Historial.destroy({ where: { id: req.params.id } });
        res.json({ message: "Registro eliminado" });
    } catch (error) { res.status(500).json({ error: error.message }); }
});

export default router;