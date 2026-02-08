import { DataTypes } from 'sequelize';
import db from '../db.js';

const Taller = db.define('talleres', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    tema: { type: DataTypes.STRING, allowNull: false },
    fecha: { type: DataTypes.DATEONLY, defaultValue: DataTypes.NOW },
    objetivo: { type: DataTypes.TEXT },
    acuerdos: { type: DataTypes.TEXT }, // RF 31: Documentar acuerdos
    facilitador: { type: DataTypes.STRING } // Quién imparte el taller
});

export default Taller;