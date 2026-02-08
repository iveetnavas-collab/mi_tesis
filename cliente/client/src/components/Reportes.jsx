import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, PieChart, Pie, Cell, ResponsiveContainer, Legend } from 'recharts';

const Reportes = () => {
  const [dataGrafica, setDataGrafica] = useState([]);
  const [dataSexo, setDataSexo] = useState([]);

 useEffect(() => {
  fetch('http://localhost:5000/api/estudiantes')
    .then(res => res.json())
    .then(estudiantes => {
        console.log("Datos recibidos del servidor:", estudiantes);
        if (estudiantes.length === 0) {
          console.warn("No hay estudiantes en la base de datos");
          return;
      }
        // --- Lógica para Gráfico de Diagnósticos TEA ---
      const conteoDiagnostico = estudiantes.reduce((acc, est) => {
        // Limpiamos el texto para que no haya errores por mayúsculas/minúsculas
        const diag = est.diagnostico ? est.diagnostico.trim() : "Sin Diagnóstico";
        acc[diag] = (acc[diag] || 0) + 1;
        return acc;
      }, {});
      
      const formateadoDiagnostico = Object.keys(conteoDiagnostico).map(nombre => ({
        name: nombre,
        value: conteoDiagnostico[nombre]
      }));

      setDataGrafica(formateadoDiagnostico); // Usaremos esto para una gráfica de pastel o barras
    });
}, []);

  const COLORS = ['#0088FE', '#FF8042'];

  return (
    <div className="p-6 bg-gray-50 min-h-screen animate-in fade-in duration-700">
      <h2 className="text-3xl font-bold text-gray-800 mb-8 border-b-2 border-blue-500 pb-2">
        Análisis Visual de Datos
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Gráfico de pastel :muestre la variedad de diagnósticos en la escuela */}
      <div className="bg-white p-6 rounded-2xl shadow-lg">
  <h3 className="text-lg font-semibold text-gray-700 mb-4 italic">Prevalencia por Tipo de Diagnóstico (TEA)</h3>
  <ResponsiveContainer width="100%" height={300}>
    <PieChart>
      <Pie
        data={dataGrafica} // Datos de diagnósticos
        cx="50%"
        cy="50%"
        innerRadius={60}
        outerRadius={100}
        fill="#8884d8"
        paddingAngle={5}
        dataKey="value"
        label
      >
        {dataGrafica.map((entry, index) => (
          <Cell key={`cell-${index}`} fill={['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#AF19FF'][index % 5]} />
        ))}
      </Pie>
      <Tooltip />
      <Legend />
    </PieChart>
  </ResponsiveContainer>
</div>

        {/* Gráfico Circular: Distribución por Sexo */}
        <div className="bg-white p-6 rounded-2xl shadow-lg">
          <h3 className="text-lg font-semibold text-gray-700 mb-4 italic">Distribución por Sexo</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={dataSexo}
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
              >
                {dataSexo.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

      </div>

      <div className="mt-8 p-6 bg-blue-600 rounded-2xl text-white shadow-xl">
        <h3 className="text-xl font-bold mb-2">Resumen Ejecutivo</h3>
        <p className="opacity-90">
          El sistema reporta un total de <b>{dataSexo.reduce((a, b) => a + b.value, 0)}</b> estudiantes activos. 
          Esta visualización permite a la dirección de la escuela <b>"Haydée Santamaría"</b> tomar decisiones sobre la asignación de recursos y personal terapéutico según la densidad de alumnos por grado.
        </p>
      </div>
    </div>
  );
};

export default Reportes;