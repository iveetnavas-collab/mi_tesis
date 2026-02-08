import express from 'express';
const router = express.Router();
import Usuario from '../models/Usuario.js';
import bcrypt from 'bcrypt';

// RF 1: Autenticar usuario (LOGIN) - Debe ir ANTES que router.post('/')
router.post('/login', async (req, res) => {
    console.log("Datos recibidos en el server:", req.body); // <-- AÑADE ESTO
    try {
        const { usuario, password } = req.body;

        console.log('Intento de login:', { usuario, passwordRecibida: password ? '***' : 'NO_ENVIADA' });

        // 1. Buscar al usuario por su nombre de usuario
        const user = await Usuario.findOne({ where: { usuario } });

        if (!user) {
            console.log(`Usuario no encontrado: ${usuario}`);
            return res.status(404).json({ error: "El nombre de usuario no existe" });
        }

        console.log(`Usuario encontrado: ${usuario}`);

        // 2. Verificar la contraseña usando bcrypt
        const esValida = await bcrypt.compare(password, user.password);
        
        console.log(`Verificación de contraseña: ${esValida ? 'VÁLIDA' : 'INVÁLIDA'}`);

        if (!esValida) {
            return res.status(401).json({ error: "Contraseña incorrecta" });
        }

        // 3. Responder con los datos del usuario (sin la contraseña)
        res.json({
            id: user.id,
            nombre: user.nombre,
            usuario: user.usuario,
            rol: user.rol || 'maestro'
        });

    } catch (error) {
        console.error('Error en login:', error);
        res.status(500).json({ error: "Error interno del servidor" });
    }
});

// RUTA TEMPORAL: Crear usuario de prueba
router.post('/seed', async (req, res) => {
    try {
        const usuarioPrueba = await Usuario.create({
            nombre: 'Administrador',
            usuario: 'admin',
            password: await bcrypt.hash('admin123', 10),
            rol: 'admin'
        });
        res.json({ message: 'Usuario de prueba creado', usuario: usuarioPrueba });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// RF 2: Crear usuario
router.post('/', async (req, res) => {
    try {
        const { password } = req.body;
        const hashedPassword = await bcrypt.hash(password, 10);
        const nuevo = await Usuario.create({ ...req.body, password: hashedPassword });
        res.json(nuevo);
    } catch (error) { res.status(500).json({ error: error.message }); }
});

// RF 3: Leer usuarios
router.get('/', async (req, res) => {
    try {
        const usuarios = await Usuario.findAll({ attributes: { exclude: ['password'] } });
        res.json(usuarios);
    } catch (error) { res.status(500).json({ error: error.message }); }
});

// RF 4: Actualizar usuario
router.put('/:id', async (req, res) => {
    try {
        await Usuario.update(req.body, { where: { id: req.params.id } });
        res.json({ message: "Usuario actualizado" });
    } catch (error) { res.status(500).json({ error: error.message }); }
});

// RF 5: Eliminar usuario
router.delete('/:id', async (req, res) => {
    try {
        await Usuario.destroy({ where: { id: req.params.id } });
        res.json({ message: "Usuario eliminado" });
    } catch (error) { res.status(500).json({ error: error.message }); }
});

// RF 6: Cambiar contraseña
router.put('/password/:id', async (req, res) => {
    try {
        const { nuevaPassword } = req.body;
        const hashedPassword = await bcrypt.hash(nuevaPassword, 10);
        await Usuario.update({ password: hashedPassword }, { where: { id: req.params.id } });
        res.json({ message: "Contraseña actualizada" });
    } catch (error) { res.status(500).json({ error: error.message }); }
});
// En servidor/routes/usuarios.js
router.put('/password/:id', async (req, res) => {
    try {
        const { nuevaPassword } = req.body;
        
        // Encriptamos la nueva contraseña antes de guardarla
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(nuevaPassword, salt);
        
        await Usuario.update(
            { password: hashedPassword }, 
            { where: { id: req.params.id } }
        );
        
        res.json({ message: "Contraseña actualizada correctamente" });
    } catch (error) {
        res.status(500).json({ error: "Error al cambiar la contraseña" });
    }
});
export default router;