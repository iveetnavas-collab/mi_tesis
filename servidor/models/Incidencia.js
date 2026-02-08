import { DataTypes } from 'sequelize';
import db from '../db.js';

const Incidencia = db.define('incidencia', {
    estadoAnimo: {
        type: DataTypes.STRING, // Ej: "Ansioso", "Feliz", "Irritable"
        allowNull: false
    },
    disparador: {
        type: DataTypes.STRING, // Ej: "Ruido fuerte", "Cambio de rutina"
        allowNull: true
    },
    descripcion: {
        type: DataTypes.TEXT,
        allowNull: false
    },
    fecha: {
        type: DataTypes.DATEONLY,   
        defaultValue: DataTypes.NOW
    }
});

export default Incidencia;