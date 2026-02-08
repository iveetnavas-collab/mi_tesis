import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const ExpedienteAlumno = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [alumno, setAlumno] = useState(null);

  // ESTADOS PARA HISTORIAL Y EVALUACIONES
  const [historial, setHistorial] = useState([]);
  const [nuevoRegistro, setNuevoRegistro] = useState({ tipo: 'Evaluación', descripcion: '' });
  const [evaluaciones, setEvaluaciones] = useState([]);
  const [nuevaEval, setNuevaEval] = useState({ area: 'Académica', calificacion: '', observaciones: '', periodo: '' });
  const [mostrarFormEval, setMostrarFormEval] = useState(false);

  useEffect(() => {
    fetch(`http://localhost:5000/api/estudiantes/${id}`)
      .then(res => res.json())
      .then(data => {
        setAlumno(data);
        console.log("Datos cargados:", data); // Esto te ayudará a ver los nombres reales en la consola
      })
      .catch(err => console.error("Error Alumno:", err));

    cargarHistorial();
    cargarEvaluaciones();
  }, [id]);

  const cargarHistorial = () => {
    fetch(`http://localhost:5000/api/historial/estudiante/${id}`)
      .then(res => res.json())
      .then(data => setHistorial(data))
      .catch(err => console.error("Error Historial:", err));
  };

  const cargarEvaluaciones = () => {
    fetch(`http://localhost:5000/api/evaluaciones/estudiante/${id}`)
      .then(res => res.json())
      .then(data => setEvaluaciones(data))
      .catch(err => console.error("Error Evals:", err));
  };

  const handleGuardarEvaluacion = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:5000/api/evaluaciones', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...nuevaEval, estudianteId: id })
      });
      if (res.ok) {
        setNuevaEval({ area: 'Académica', calificacion: '', observaciones: '', periodo: '' });
        setMostrarFormEval(false);
        cargarEvaluaciones();
      }
    } catch (error) { console.error(error); }
  };

  const handleEliminar = async () => {
    if (window.confirm("¿Estás seguro de que deseas eliminar este expediente?")) {
      await fetch(`http://localhost:5000/api/estudiantes/${id}`, { method: 'DELETE' });
      navigate('/');
    }
  };

  if (!alumno) return <div className="p-10 text-center font-bold">Cargando datos del expediente...</div>;

  return (
    <div className="p-8 bg-gray-50 min-h-screen font-sans">
      {/* BARRA DE ACCIONES SUPERIOR */}
      <div className="max-w-6xl mx-auto flex justify-between items-center mb-8">
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-slate-500 font-bold hover:text-blue-600 transition">
          <span className="text-xl">←</span> Volver al Listado
        </button>
        <div className="flex gap-3">
          <button onClick={() => navigate(`/editar-estudiante/${id}`)} className="bg-amber-500 hover:bg-amber-600 text-white px-6 py-2.5 rounded-xl font-bold shadow-lg transition-all flex items-center gap-2">
            <span>✏️</span> Editar Alumno
          </button>
          <button onClick={handleEliminar} className="bg-white text-red-500 border-2 border-red-500 hover:bg-red-50 px-6 py-2.5 rounded-xl font-bold transition-all">
            🗑️ Eliminar
          </button>
        </div>
      </div>

      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* PARTE 1: CABECERA Y DATOS TÉCNICOS */}
        <div className="bg-white shadow-2xl rounded-3xl overflow-hidden border border-gray-100">
          <div className="bg-slate-900 p-10 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/10 rounded-full -mr-32 -mt-32 blur-3xl"></div>
            <div className="relative z-10 flex justify-between items-end">
              <div>
                <span className="bg-blue-500/20 text-blue-300 text-[10px] font-black uppercase tracking-[0.3em] px-3 py-1 rounded-full border border-blue-500/30">
                  Expediente Clínico Escolar
                </span>
                <h1 className="text-5xl font-black uppercase tracking-tighter mt-4">{alumno.nombre_apellido}</h1>
                <p className="text-slate-400 font-bold text-xs mt-2 tracking-widest uppercase">ID Sistema: CAD-00{id} | Status: Activo</p>
              </div>
              <div className="bg-blue-600 p-6 rounded-3xl text-center shadow-2xl transform rotate-3">
                <p className="text-[10px] font-black uppercase opacity-80">Grado Actual</p>
                <p className="text-3xl font-black">{alumno.grado}</p>
              </div>
            </div>
          </div>

          <div className="p-10 grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* I. Info General */}
            <div className="space-y-6">
              <h3 className="text-blue-600 font-black text-xs uppercase tracking-[0.2em] border-b pb-2">I. Perfil del Alumno</h3>
              <div className="space-y-3">
                <div className="flex justify-between border-b border-gray-50 pb-2"><span className="text-gray-400 font-bold text-xs uppercase">Edad</span><span className="font-bold text-slate-700">{alumno.edad} años</span></div>
                <div className="flex justify-between border-b border-gray-50 pb-2"><span className="text-gray-400 font-bold text-xs uppercase">Sexo</span><span className="font-bold text-slate-700">{alumno.sexo}</span></div>
                <div className="flex justify-between border-b border-gray-50 pb-2"><span className="text-gray-400 font-bold text-xs uppercase">Tutor</span><span className="font-bold text-slate-700">{alumno.responsable}</span></div>
                <div className="flex justify-between border-b border-gray-50 pb-2"><span className="text-gray-400 font-bold text-xs uppercase">Docente</span><span className="font-bold text-slate-700">{alumno.maestro}</span></div>
                <div className="flex justify-between"><span className="text-gray-400 font-bold text-xs uppercase">Familia</span><span className="font-bold text-slate-700">{alumno.tipo_familia}</span></div>
              </div>
            </div>

            {/* II. Diagnóstico */}
            <div className="space-y-6">
              <h3 className="text-purple-600 font-black text-xs uppercase tracking-[0.2em] border-b pb-2">II. Observaciones Clínicas</h3>
              <div className="bg-slate-50 p-6 rounded-3xl border-2 border-dashed border-slate-200">
                <p className="text-sm text-slate-600 leading-relaxed italic">
                  "{alumno.diagnostico || 'No se han registrado observaciones clínicas detalladas para este expediente.'}"
                </p>
              </div>
            </div>

            {/* III. TABLA DE NIVELES TÉCNICA (CON RASTREO DE DATOS) */}
            <div className="bg-slate-900 rounded-3xl p-8 shadow-2xl">
              <h3 className="text-amber-400 font-black text-xs uppercase tracking-[0.2em] mb-6 flex items-center gap-2">
                <span className="w-2 h-2 bg-amber-400 rounded-full animate-pulse"></span>
                III. Evaluación de Áreas
              </h3>
              <div className="space-y-4">
                {[
                  { label: 'Socialización', val: alumno.socializar, col: 'text-blue-400' },
                  { 
                    label: 'Comunicación', 
                    // Si el nombre largo está vacío, intenta con los nombres cortos del backend
                    val: alumno.comunicacion_lenguaje || alumno.comunicar || alumno.lenguaje, 
                    col: 'text-emerald-400' 
                  },
                  { label: 'Estado Conducta', val: alumno.conducta, col: 'text-red-400' },
                  { label: 'Escolalia', val: alumno.escolalia, col: 'text-amber-400' }
                ].map((item, index) => (
                  <div key={index} className="flex justify-between items-center border-b border-slate-800 pb-3">
                    <span className="text-[10px] font-bold text-slate-500 uppercase">{item.label}</span>
                    <span className={`font-black text-sm uppercase ${item.col}`}>
                      {item.val || "Pendiente"}
                    </span>
                  </div>
                ))}
              </div>
              <p className="text-[9px] text-slate-500 mt-6 text-center italic uppercase tracking-widest">Resumen técnico de desarrollo</p>
            </div>
          </div>
        </div>

        {/* PARTE 2: SEGUIMIENTO PERIÓDICO */}
        <div className="bg-white shadow-xl rounded-3xl p-10 border border-indigo-50">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h3 className="text-2xl font-black text-slate-800">📊 Seguimiento Periódico</h3>
              <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mt-1">Registros de avance académico y conductual</p>
            </div>
            <button onClick={() => setMostrarFormEval(!mostrarFormEval)} className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-xl font-bold text-xs uppercase tracking-tighter transition-all">
              {mostrarFormEval ? '✕ Cancelar' : '+ Nueva Evaluación'}
            </button>
          </div>

          {mostrarFormEval && (
            <form onSubmit={handleGuardarEvaluacion} className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-indigo-50 p-8 rounded-3xl mb-10 border border-indigo-100 animate-in fade-in slide-in-from-top-4">
              <div className="space-y-1">
                <label className="text-[10px] font-black text-indigo-400 uppercase ml-1">Área de Evaluación</label>
                <select className="w-full p-3 rounded-xl border bg-white font-bold text-slate-700" value={nuevaEval.area} onChange={e => setNuevaEval({...nuevaEval, area: e.target.value})}>
                  <option>Académica</option><option>Conductual</option><option>Terapéutica</option>
                </select>
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-black text-indigo-400 uppercase ml-1">Periodo Escolar</label>
                <input className="w-full p-3 rounded-xl border bg-white" placeholder="Ej: Enero - Marzo 2024" value={nuevaEval.periodo} onChange={e => setNuevaEval({...nuevaEval, periodo: e.target.value})} required />
              </div>
              <div className="md:col-span-2 space-y-1">
                <label className="text-[10px] font-black text-indigo-400 uppercase ml-1">Resultado del Alumno</label>
                <input className="w-full p-3 rounded-xl border bg-white" placeholder="Ej: Logrado / En Proceso" value={nuevaEval.calificacion} onChange={e => setNuevaEval({...nuevaEval, calificacion: e.target.value})} required />
              </div>
              <div className="md:col-span-2 space-y-1">
                <label className="text-[10px] font-black text-indigo-400 uppercase ml-1">Observaciones</label>
                <textarea className="w-full p-3 rounded-xl border bg-white resize-none h-24" placeholder="Detalles..." value={nuevaEval.observaciones} onChange={e => setNuevaEval({...nuevaEval, observaciones: e.target.value})} />
              </div>
              <button type="submit" className="md:col-span-2 bg-indigo-600 text-white py-4 rounded-xl font-black uppercase shadow-lg hover:bg-indigo-700 transition">Registrar Evaluación</button>
            </form>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {evaluaciones.length === 0 ? 
              <div className="col-span-full py-10 text-center bg-gray-50 rounded-3xl border-2 border-dashed border-gray-200">
                <p className="text-gray-400 italic text-sm font-bold uppercase tracking-widest">No hay evaluaciones registradas</p>
              </div> 
              :
              evaluaciones.map(ev => (
                <div key={ev.id} className="p-6 rounded-3xl bg-white border border-gray-100 shadow-sm hover:shadow-md transition-all relative group">
                  <span className={`absolute top-4 right-4 text-[9px] font-black px-2 py-1 rounded uppercase ${ev.area === 'Académica' ? 'bg-blue-100 text-blue-600' : 'bg-orange-100 text-orange-600'}`}>
                    {ev.area}
                  </span>
                  <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">{ev.periodo}</p>
                  <h4 className="font-black text-slate-800 text-lg mb-2">{ev.calificacion}</h4>
                  <p className="text-xs text-slate-500 leading-relaxed">{ev.observaciones}</p>
                </div>
              ))
            }
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExpedienteAlumno;