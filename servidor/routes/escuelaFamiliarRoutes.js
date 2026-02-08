import express from 'express';
const router = express.Router();
import EscuelaFamiliar from '../models/EscuelaFamiliar.js';

// RF 34: Registrar Acta
router.post('/', async (req, res) => {
    try {
        const nuevaActa = await EscuelaFamiliar.create(req.body);
        res.status(201).json(nuevaActa);
    } catch (error) { res.status(500).json({ error: error.message }); }
});

// RF 35: Consultar Actas
router.get('/', async (req, res) => {
    try {
        const actas = await EscuelaFamiliar.findAll({ order: [['fecha', 'DESC']] });
        res.json(actas);
    } catch (error) { res.status(500).json({ error: error.message }); }
});

// RF 36: Actualizar Acta
router.put('/:id', async (req, res) => {
    try {
        await EscuelaFamiliar.update(req.body, { where: { id: req.params.id } });
        res.json({ mensaje: "Acta actualizada correctamente" });
    } catch (error) { res.status(500).json({ error: error.message }); }
});

export default router;