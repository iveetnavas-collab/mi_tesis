import { DataTypes } from 'sequelize';
import db from '../db.js';

const Evaluacion = db.define('evaluaciones', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    estudianteId: { type: DataTypes.INTEGER, allowNull: false },
    area: { type: DataTypes.STRING, allowNull: false },
    calificacion: { type: DataTypes.STRING, allowNull: false },
    observaciones: { type: DataTypes.TEXT },
    periodo: { type: DataTypes.STRING },
    fecha: { type: DataTypes.DATEONLY, defaultValue: DataTypes.NOW }
});

export default Evaluacion;