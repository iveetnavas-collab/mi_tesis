import React, { useEffect, useState } from 'react';

const StatCard = ({ title, count, color, icon }) => (
  <div className={`bg-white p-6 rounded-2xl shadow-sm border-b-4 ${color} flex items-center justify-between`}>
    <div>
      <p className="text-sm text-gray-500 font-medium uppercase tracking-wider">{title}</p>
      <p className="text-3xl font-bold text-gray-800 mt-1">{count}</p>
    </div>
    <div className={`text-2xl`}>{icon}</div>
  </div>
);

const StatsGrid = ({ refreshKey }) => {
  const [stats, setStats] = useState({
    total: 0,
    alertas: 0,
    progreso: 0
  });

  useEffect(() => {
    // Llamamos a la API de estudiantes para contar los datos reales
    fetch('http://localhost:5000/api/estudiantes')
      .then(res => res.json())
      .then(data => {
        // 1. Total de estudiantes
        const totalEstudiantes = data.length;

        // 2. Alertas Médicas (Estudiantes que tienen algo escrito en el diagnóstico)
        const conDiagnostico = data.filter(a => a.diagnostico && a.diagnostico.trim() !== "").length;

        // 3. % Metas (Un cálculo de ejemplo: estudiantes con diagnóstico completo vs total)
        const porcentaje = totalEstudiantes > 0 
          ? Math.round((conDiagnostico / totalEstudiantes) * 100) 
          : 0;

        setStats({
          total: totalEstudiantes,
          alertas: conDiagnostico,
          progreso: porcentaje
        });
      })
      .catch(err => console.error("Error cargando estadísticas:", err));
  }, [refreshKey]); // Se actualiza cada vez que el refreshKey cambie (al agregar/borrar alumnos)

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      <StatCard 
        title="Estudiantes Reales" 
        count={stats.total} 
        color="border-blue-500" 
        icon="👥" 
      />
      <StatCard 
        title="Observaciones Clínicas" 
        count={stats.alertas} 
        color="border-amber-500" 
        icon="⚠️" 
      />
      <StatCard 
        title="Completado del Sistema" 
        count={`${stats.progreso}%`} 
        color="border-emerald-500" 
        icon="📈" 
      />
    </div>
  );
};

export default StatsGrid;