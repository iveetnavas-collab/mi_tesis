import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom'; // Importante para el salto de página

const StudentTable = ({ refreshKey }) => {
  const [students, setStudents] = useState([]);
  const navigate = useNavigate(); // Hook para navegar

  const fetchStudents = async () => {
    const res = await fetch('http://localhost:5000/api/estudiantes');
    const data = await res.json();
    if (Array.isArray(data)) setStudents(data);
  };

  useEffect(() => { fetchStudents(); }, [refreshKey]);

  const eliminarEstudiante = async (id) => {
    if (window.confirm("¿Estás seguro de eliminar permanentemente a este estudiante?")) {
      await fetch(`http://localhost:5000/api/estudiantes/${id}`, { method: 'DELETE' });
      setStudents(students.filter(s => s.id !== id));
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden w-full border border-gray-200">
      <table className="w-full text-left text-sm">
        <thead className="bg-slate-800 text-white">
          <tr>
            <th className="p-4 text-lg">Listado de Estudiantes</th>
            <th className="p-4 text-right">Acciones</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s) => (
            <tr key={s.id} className="border-b hover:bg-slate-50 transition-colors">
              <td className="p-4 font-bold text-slate-700 text-base">
                {s.nombre_apellido}
              </td>
              <td className="p-4 text-right flex justify-end gap-2">
                {/* BOTÓN PRINCIPAL: LLEVA AL EXPEDIENTE */}
                <button 
                  onClick={() => navigate(`/estudiante/${s.id}`)}
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg font-bold shadow hover:bg-blue-700 transition-all flex items-center gap-2"
                >
                  📂 Abrir Expediente
                </button>
                
                {/* BOTÓN RÁPIDO: ELIMINAR */}
                <button 
                  onClick={() => eliminarEstudiante(s.id)}
                  className="bg-red-100 text-red-600 px-3 py-2 rounded-lg font-bold hover:bg-red-200 transition-all"
                  title="Eliminar registro"
                >
                  🗑️
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      
      {students.length === 0 && (
        <div className="p-10 text-center text-gray-400">
          No hay estudiantes inscritos actualmente.
        </div>
      )}
    </div>
  );
};

export default StudentTable;