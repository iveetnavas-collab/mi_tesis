import { DataTypes } from 'sequelize';
import db from '../db.js';

const EscuelaFamiliar = db.define('escuelas_familiares', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    tema: { type: DataTypes.STRING, allowNull: false },
    fecha: { type: DataTypes.DATEONLY, defaultValue: DataTypes.NOW },
    asistencia: { type: DataTypes.INTEGER }, // RF 35: Cantidad de familias
    puntos_tratados: { type: DataTypes.TEXT },
    compromisos: { type: DataTypes.TEXT }, // RF 36: Modificar acuerdos
    observaciones: { type: DataTypes.TEXT }
});

export default EscuelaFamiliar;