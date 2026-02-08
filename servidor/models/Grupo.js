import { DataTypes } from 'sequelize';
import db from '../db.js';

const Grupo = db.define('grupo', {
    nombre: {
        type: DataTypes.STRING,
        allowNull: false // Ej: "Aula 1 - Estimulación Temprana"
    },
    capacidad: {
        type: DataTypes.INTEGER,
        defaultValue: 10
    },
    ubicacion: {
        type: DataTypes.STRING // Ej: "Planta Baja, Ala Norte"
    }
});

export default Grupo;