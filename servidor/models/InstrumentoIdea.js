import { DataTypes } from 'sequelize';
import db from '../db.js';


const InstrumentoIdea = db.define('InstrumentoIdea', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
 estudianteId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
        model: 'estudiantes', // Prueba poniéndolo en minúsculas y plural
        key: 'id'
    }
},
    fecha: {
        type: DataTypes.DATEONLY,
        allowNull: false,
        defaultValue: DataTypes.NOW
    },
    // Almacenamos las 12 dimensiones como un objeto JSON
    // Ejemplo: { social: 14, comunicacion: 10, ... }
    puntuaciones: {
        type: DataTypes.JSON,
        allowNull: false
    },
    puntajeTotal: {
        type: DataTypes.INTEGER,
        allowNull: false,
        validate: {
            min: 0,
            max: 96 // El máximo puntaje posible en el inventario IDEA
        }
    },
    observaciones: {
        type: DataTypes.TEXT,
        allowNull: true
    }
}, {
    tableName: 'instrumento_idea',
    timestamps: true // Crea automáticamente createdAt y updatedAt
});

export default InstrumentoIdea;