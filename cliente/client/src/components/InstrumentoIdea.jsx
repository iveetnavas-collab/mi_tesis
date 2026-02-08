import React, { useState, useEffect } from "react";
import axios from "axios";

const InstrumentoIDEAView = ({ usuario, estudianteId, nombreEstudiante }) => {
  const [historial, setHistorial] = useState([]);
  const [modoEscritura, setModoEscritura] = useState(false);

  // RF 50: Definición de las 12 dimensiones por áreas
  const areas = [
    { nombre: "Área Social", dims: ["Relación Social", "Referencia Conjunta", "Intersubjetividad"] },
    { nombre: "Comunicación", dims: ["Funciones Comunicativas", "Lenguaje Expresivo", "Lenguaje Receptivo"] },
    { nombre: "Anticipación/Flexibilidad", dims: ["Anticipación", "Flexibilidad", "Sentido de la Actividad"] },
    { nombre: "Simbolización", dims: ["Ficción", "Imitación", "Suspensión"] }
  ];

  const [puntuaciones, setPuntuaciones] = useState({});

  // Validación: Si no hay ID de estudiante, no permitimos evaluar
  if (!estudianteId) {
    return (
      <div className="p-10 text-center bg-white rounded-3xl border-2 border-dashed border-slate-200 m-6">
        <span className="text-5xl">👤</span>
        <h2 className="text-xl font-black text-slate-800 mt-4 uppercase">No hay alumno seleccionado</h2>
        <p className="text-slate-500">Por favor, selecciona un alumno en el panel principal para realizar su evaluación IDEA.</p>
      </div>
    );
  }

  const calcularTotal = () => Object.values(puntuaciones).reduce((a, b) => a + b, 0);

  return (
    <div className="p-6 bg-slate-50 min-h-screen font-sans">
      <div className="max-w-5xl mx-auto">
        
        {/* --- EXPLICACIÓN PARA LAS MAESTRAS (Guía Clínica) --- */}
        <div className="bg-white p-6 rounded-3xl shadow-sm border-l-8 border-blue-600 mb-6">
          <h3 className="text-lg font-black text-slate-800 mb-2 uppercase flex items-center gap-2">
            📖 Guía de Puntuación (Criterios Rivière)
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            <div className="p-3 bg-green-50 rounded-xl border border-green-100">
              <p className="font-black text-green-700">0 Puntos</p>
              <p className="text-[11px] text-green-600 font-medium">Nivel de desarrollo normal para la edad o alteración mínima.</p>
            </div>
            <div className="p-3 bg-blue-50 rounded-xl border border-blue-100">
              <p className="font-black text-blue-700">2 Puntos</p>
              <p className="text-[11px] text-blue-600 font-medium">Rasgos de autismo leve. Capacidad de respuesta con apoyo.</p>
            </div>
            <div className="p-3 bg-yellow-50 rounded-xl border border-yellow-100">
              <p className="font-black text-yellow-700">4 Puntos</p>
              <p className="text-[11px] text-yellow-600 font-medium">Alteraciones cualitativas claras. Requiere mediación constante.</p>
            </div>
            <div className="p-3 bg-orange-50 rounded-xl border border-orange-100">
              <p className="font-black text-orange-700">6 Puntos</p>
              <p className="text-[11px] text-orange-600 font-medium">Afectación grave. Poca intención comunicativa o social.</p>
            </div>
            <div className="p-3 bg-red-50 rounded-xl border border-red-100">
              <p className="font-black text-red-700">8 Puntos</p>
              <p className="text-[11px] text-red-600 font-medium">Afectación profunda. Aislamiento o ausencia total de la función.</p>
            </div>
          </div>
        </div>

        {/* --- CONTENEDOR PRINCIPAL --- */}
        <div className="bg-white shadow-xl rounded-3xl overflow-hidden border border-slate-200">
          <div className="bg-slate-900 p-6 text-white flex justify-between items-center">
            <div>
              <p className="text-blue-400 text-[10px] font-black uppercase tracking-widest">Alumno: {nombreEstudiante}</p>
              <h2 className="text-2xl font-black">Evaluación PEI - Inventario IDEA</h2>
            </div>
            {!modoEscritura && (
              <button onClick={() => setModoEscritura(true)} className="bg-blue-600 px-6 py-2 rounded-xl font-bold hover:bg-blue-500 transition-all">
                + Iniciar Valoración
              </button>
            )}
          </div>

          {modoEscritura ? (
            <div className="p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
                {areas.map((area) => (
                  <div key={area.nombre} className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                    <h4 className="text-blue-700 font-black text-sm uppercase mb-4 border-b pb-2">{area.nombre}</h4>
                    {area.dims.map((dim) => (
                      <div key={dim} className="mb-6">
                        <div className="flex justify-between items-center mb-2">
                          <label className="text-xs font-bold text-slate-600">{dim}</label>
                          <span className="text-lg font-black text-blue-600">{puntuaciones[dim] || 0}</span>
                        </div>
                        <input 
                          type="range" min="0" max="8" step="2"
                          value={puntuaciones[dim] || 0}
                          onChange={(e) => setPuntuaciones({...puntuaciones, [dim]: parseInt(e.target.value)})}
                          className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                        />
                      </div>
                    ))}
                  </div>
                ))}
              </div>

              <div className="mt-8 flex justify-between items-center p-6 bg-slate-900 rounded-2xl text-white">
                <div>
                  <p className="text-xs opacity-60 uppercase font-bold">Total Afectación:</p>
                  <p className="text-4xl font-black">{calcularTotal()} / 96</p>
                </div>
                <div className="flex gap-4">
                  <button onClick={() => setModoEscritura(false)} className="font-bold text-slate-400 hover:text-white transition-colors">Cancelar</button>
                  <button className="bg-blue-600 px-10 py-3 rounded-xl font-black uppercase hover:bg-blue-500 shadow-lg">Guardar en PostgreSQL</button>
                </div>
              </div>
            </div>
          ) : (
             <div className="p-20 text-center text-slate-400 font-bold uppercase tracking-widest">Presione el botón para comenzar la evaluación de este periodo.</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default InstrumentoIDEAView;