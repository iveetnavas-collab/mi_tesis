import express from 'express';
import Docente from '../models/Docente.js';
const router = express.Router();

router.get('/', async (req, res) => res.json(await Docente.findAll()));
router.post('/', async (req, res) => res.json(await Docente.create(req.body)));
router.put('/:id', async (req, res) => {
    await Docente.update(req.body, { where: { id: req.params.id } });
    res.json({ msj: "Actualizado" });
});
router.delete('/:id', async (req, res) => {
    await Docente.destroy({ where: { id: req.params.id } });
    res.json({ msj: "Eliminado" });
});

export default router;