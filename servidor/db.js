import { Sequelize } from 'sequelize';

// Sustituye 'tu_usuario', 'tu_password' y 'nombre_bd' por tus datos de PostgreSQL
const db = new Sequelize('escuela_db', 'postgres', '1234', {
    host: 'localhost',
    dialect: 'postgres',
    logging: false, 
});
export default db;
