import { DataTypes } from 'sequelize';
import db from '../db.js';


const Estudiante = db.define('estudiante', {
    // Datos Generales
    nombre_apellido: { type: DataTypes.STRING, allowNull: false },
    sexo: { type: DataTypes.STRING },
    edad: { type: DataTypes.INTEGER },
    grado: { type: DataTypes.STRING },
    raza: { type: DataTypes.STRING },
    maestro: { type: DataTypes.STRING },
    curso: { type: DataTypes.STRING },
    fecha_elaboracion: { type: DataTypes.DATEONLY },

    // Datos de Interés
    procedencia: { type: DataTypes.STRING },
    permanencia: { type: DataTypes.STRING },
    atencion_combinada: { type: DataTypes.STRING },
    convenio_talleres: { type: DataTypes.STRING },
    diagnostico: { type: DataTypes.TEXT },
    tta_enfermedades: { type: DataTypes.TEXT },

    // Puntuación por Áreas Afectadas
    socializar: { type: DataTypes.STRING },
    comunicacion_lenguaje: { type: DataTypes.STRING },
    comunicar: { type: DataTypes.STRING },
    lenguaje: { type: DataTypes.STRING },
    conducta: { type: DataTypes.STRING },
    verbales: { type: DataTypes.STRING },
    no_verbales: { type: DataTypes.STRING },
    escolalia: { type: DataTypes.STRING },

    // Esfera Afectiva Voluntaria
    emocion: { type: DataTypes.STRING },
    actitud_criticas: { type: DataTypes.STRING },
    frustracion: { type: DataTypes.STRING },
    sentimiento: { type: DataTypes.STRING },
    actitud: { type: DataTypes.STRING },
    conviccion: { type: DataTypes.STRING },
    motivos_intereses: { type: DataTypes.TEXT },

    // Datos Familiares (Estructura de Convivencia)
    tipo_familia: { type: DataTypes.STRING }, // nuclear, incompleta, reposicion, etc.
    responsable: { type: DataTypes.STRING },
    pcc: { type: DataTypes.BOOLEAN, defaultValue: false },
    sin_vinculo_laboral: { type: DataTypes.BOOLEAN, defaultValue: false }
});
 
export default Estudiante;