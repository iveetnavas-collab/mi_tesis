import express from 'express';
import Grupo from '../models/Grupo.js';

const router = express.Router();

// 1. OBTENER TODOS LOS GRUPOS (READ)
router.get('/', async (req, res) => {
    const grupos = await Grupo.findAll();
    res.json(grupos);
});

// 2. CREAR GRUPO (CREATE)
router.post('/', async (req, res) => {
    try {
        const nuevo = await Grupo.create(req.body);
        res.json(nuevo);
    } catch (error) {
        res.status(500).json({ mensaje: "Error al crear" });
    }
});

// 3. ELIMINAR GRUPO (DELETE)
router.delete('/:id', async (req, res) => {
    await Grupo.destroy({ where: { id: req.params.id } });
    res.json({ mensaje: "Eliminado" });
});
//editar
router.put('/:id', async (req, res) => {
    try {
        await Grupo.update(req.body, { where: { id: req.params.id } });
        res.json({ mensaje: "Actualizado con éxito" });
    } catch (error) {
        res.status(500).json({ mensaje: "Error al actualizar" });
    }
});

export default router;