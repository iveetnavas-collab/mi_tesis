import { DataTypes } from 'sequelize';
import db from '../db.js';

const Usuario = db.define('usuario', {
    nombre: { type: DataTypes.STRING },
    usuario: { type: DataTypes.STRING, unique: true }, 
    password: { type: DataTypes.STRING },
    rol: { type: DataTypes.STRING, defaultValue: 'maestro' }
});

export default Usuario;