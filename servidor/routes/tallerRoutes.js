import express from 'express';
const router = express.Router();
import Taller from '../models/Taller.js';

// RF 31: Registrar Taller
router.post('/', async (req, res) => {
    try {
        const nuevo = await Taller.create(req.body);
        res.json(nuevo);
    } catch (error) { res.status(500).json({ error: error.message }); }
});

// RF 32: Consultar Talleres
router.get('/', async (req, res) => {
    try {
        const lista = await Taller.findAll({ order: [['fecha', 'DESC']] });
        res.json(lista);
    } catch (error) { res.status(500).json({ error: error.message }); }
});

// RF 33: Actualizar Taller (Editar acuerdos o temas)
router.put('/:id', async (req, res) => {
    try {
        await Taller.update(req.body, { where: { id: req.params.id } });
        res.json({ message: "Taller actualizado" });
    } catch (error) { res.status(500).json({ error: error.message }); }
});

export default router;