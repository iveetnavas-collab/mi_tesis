import { DataTypes } from 'sequelize';
import db from '../db.js';

const Historial = db.define('historial', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    estudianteId: { type: DataTypes.INTEGER, allowNull: false },
    tipo: { 
        type: DataTypes.ENUM('Diagnóstico', 'Evaluación', 'Evolución'), 
        defaultValue: 'Evaluación' 
    },
    descripcion: { type: DataTypes.TEXT, allowNull: false },
    fecha: { type: DataTypes.DATEONLY, defaultValue: DataTypes.NOW },
    profesional: { type: DataTypes.STRING } // Nombre del maestro o psicólogo
});

export default Historial;