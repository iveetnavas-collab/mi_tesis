import { DataTypes } from 'sequelize';
import db from '../db.js';

const Docente = db.define('docente', {
    nombre: { type: DataTypes.STRING, allowNull: false },
    especialidad: { type: DataTypes.STRING }, // Logopedia, Psicología, etc.
    carnet: { type: DataTypes.STRING, unique: true },
    telefono: { type: DataTypes.STRING }
});

export default Docente;