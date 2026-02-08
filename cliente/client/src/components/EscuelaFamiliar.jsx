import React, { useState, useEffect } from 'react';

const EscuelaFamiliar = ({ usuario }) => {
  const [actas, setActas] = useState([]);
  const [editando, setEditando] = useState(null);
  
  const esAdmin = usuario?.rol === 'admin';

  const temasPorMes = {
    "09": "La trata de personas: Sin rostros, sin edades",
    "10": "La inclusión educativa: Calidad de vida",
    "11": "La sexualidad en nuestros educadores",
    "12": "Métodos a seguir para mejorar la conducta (comportamiento)",
    "01": "El proceso de atención combinada: Retos y desafíos",
    "02": "Estrategia para el desarrollo de la comunicación",
    "03": "La adicción a los psicogramas como manifestación del consumo de drogas y sus consecuencias",
    "04": "La socialización: ¿Cómo ayuda al niño a integrarse a los grupos?"
  };

  const [nuevaActa, setNuevaActa] = useState({
    fecha: new Date().toISOString().split('T')[0],
    hora: "08:00",
    tema: "",
    objetivo: "",
    ordenDia: "",
    desarrollo: "",
    asistencia: [] // Lista de objetos {rol, familiar, educador}
  });

  useEffect(() => {
    const datos = localStorage.getItem('actas_escuela_v2');
    if (datos) setActas(JSON.parse(datos));
  }, []);

  useEffect(() => {
    const mes = nuevaActa.fecha.split('-')[1];
    setNuevaActa(prev => ({ ...prev, tema: temasPorMes[mes] || "Tema no definido para este mes" }));
  }, [nuevaActa.fecha]);

  // --- LÓGICA DE ASISTENCIA TIPO LISTA ---
  const agregarFilaAsistencia = () => {
    setNuevaActa({
      ...nuevaActa,
      asistencia: [...nuevaActa.asistencia, { rol: 'Madre', familiar: '', educador: '' }]
    });
  };

  const eliminarFilaAsistencia = (index) => {
    const nuevaLista = nuevaActa.asistencia.filter((_, i) => i !== index);
    setNuevaActa({ ...nuevaActa, asistencia: nuevaLista });
  };

  const actualizarAsistencia = (index, campo, valor) => {
    const nuevaLista = [...nuevaActa.asistencia];
    nuevaLista[index][campo] = valor;
    setNuevaActa({ ...nuevaActa, asistencia: nuevaLista });
  };

  // --- CRUD OPERACIONES ---
  const guardarActa = (e) => {
    e.preventDefault();
    if (!esAdmin) return;

    // VALIDACIÓN 1: Que exista la lista
    if (nuevaActa.asistencia.length === 0) {
      alert("⚠️ Error: Debe agregar al menos a una persona en la asistencia.");
      return;
    }

    // VALIDACIÓN 2: Que los nombres no estén vacíos
    const incompleto = nuevaActa.asistencia.some(a => !a.familiar.trim() || !a.educador.trim());
    if (incompleto) {
      alert("⚠️ Error: Todos los campos de familiar y educador deben estar llenos.");
      return;
    }

    const nuevasActas = editando 
      ? actas.map(a => a.id === editando ? { ...nuevaActa, id: editando } : a)
      : [...actas, { ...nuevaActa, id: Date.now() }];
    
    setActas(nuevasActas);
    localStorage.setItem('actas_escuela_v2', JSON.stringify(nuevasActas));
    
    setEditando(null);
    setNuevaActa({ 
      fecha: new Date().toISOString().split('T')[0], 
      hora: "08:00", 
      tema: "", 
      objetivo: "", 
      ordenDia: "", 
      desarrollo: "", 
      asistencia: [] 
    });
    alert("✅ Acta guardada con éxito");
  };

  const eliminarActa = (id) => {
    if (!esAdmin) return;
    if (window.confirm("¿Desea eliminar esta acta permanentemente?")) {
      const nuevas = actas.filter(a => a.id !== id);
      setActas(nuevas);
      localStorage.setItem('actas_escuela_v2', JSON.stringify(nuevas));
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-4 bg-gray-50 min-h-screen font-sans">
      <h1 className="text-3xl font-black text-blue-900 mb-8 border-b-4 border-blue-600 pb-2 flex justify-between items-center">
        Escuela de Educación Familiar
        <span className="text-xs bg-gray-200 px-3 py-1 rounded-full text-gray-600 font-bold uppercase">
          Modo: {esAdmin ? "Administrador" : "Maestro"}
        </span>
      </h1>

      {esAdmin && (
        <form onSubmit={guardarActa} className="bg-white shadow-2xl rounded-lg p-8 border border-gray-200 mb-12">
          <h2 className="text-xl font-bold mb-6 text-blue-700 uppercase">
            {editando ? '📝 Editando Acta Oficial' : '➕ Crear Nueva Acta de Reunión'}
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase">Fecha</label>
              <input type="date" className="w-full p-2 border rounded font-bold" value={nuevaActa.fecha} onChange={e => setNuevaActa({...nuevaActa, fecha: e.target.value})} />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase">Hora</label>
              <input type="time" className="w-full p-2 border rounded font-bold" value={nuevaActa.hora} onChange={e => setNuevaActa({...nuevaActa, hora: e.target.value})} />
            </div>
            <div>
              <label className="block text-xs font-bold text-blue-500 uppercase">Tema Sugerido</label>
              <div className="p-2 bg-blue-50 border border-blue-200 rounded font-bold text-blue-800 text-sm h-10.5 flex items-center">{nuevaActa.tema}</div>
            </div>
          </div>

          <div className="space-y-4 mb-6">
            <textarea className="w-full p-3 border rounded-lg h-20 text-sm" value={nuevaActa.objetivo} onChange={e => setNuevaActa({...nuevaActa, objetivo: e.target.value})} placeholder="¿Por qué se hace la reunión? (Objetivo)" required />
            <textarea className="w-full p-3 border rounded-lg h-20 text-sm" value={nuevaActa.ordenDia} onChange={e => setNuevaActa({...nuevaActa, ordenDia: e.target.value})} placeholder="Orden del día (puntos a tratar)..." required />
            <textarea className="w-full p-3 border rounded-lg h-40 text-sm" value={nuevaActa.desarrollo} onChange={e => setNuevaActa({...nuevaActa, desarrollo: e.target.value})} placeholder="Explique aquí todo lo que pasó en la reunión..." required />
          </div>

          {/* SECCIÓN DE ASISTENCIA TIPO LISTA */}
          <div className="bg-slate-100 p-6 rounded-xl mb-6 border border-slate-200">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-slate-700 uppercase text-sm tracking-tighter">Registro de Asistencia (Padres y Educadores)</h3>
              <button 
                type="button" 
                onClick={agregarFilaAsistencia} 
                className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-xs font-black shadow transition-colors"
              >
                + AGREGAR PARTICIPANTE
              </button>
            </div>

            {nuevaActa.asistencia.length === 0 ? (
              <p className="text-center py-4 text-slate-400 italic text-sm">No hay personas agregadas a la lista todavía.</p>
            ) : (
              <div className="space-y-2">
                {nuevaActa.asistencia.map((item, index) => (
                  <div key={index} className="grid grid-cols-1 md:grid-cols-12 gap-2 bg-white p-2 rounded shadow-sm border items-center">
                    <div className="md:col-span-3">
                      <select className="w-full p-1 text-sm border rounded bg-gray-50" value={item.rol} onChange={e => actualizarAsistencia(index, 'rol', e.target.value)}>
                        <option value="Madre">Madre</option>
                        <option value="Padre">Padre</option>
                        <option value="Tutor">Tutor</option>
                      </select>
                    </div>
                    <div className="md:col-span-4">
                      <input type="text" placeholder="Nombre del Familiar" className="w-full p-1 text-sm border rounded" value={item.familiar} onChange={e => actualizarAsistencia(index, 'familiar', e.target.value)} />
                    </div>
                    <div className="md:col-span-4">
                      <input type="text" placeholder="Nombre del Educador" className="w-full p-1 text-sm border rounded" value={item.educador} onChange={e => actualizarAsistencia(index, 'educador', e.target.value)} />
                    </div>
                    <div className="md:col-span-1 text-right">
                      <button type="button" onClick={() => eliminarFilaAsistencia(index)} className="text-red-500 font-bold hover:bg-red-50 px-2 rounded">✕</button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <button type="submit" className="w-full bg-blue-800 text-white py-4 rounded-xl font-black hover:bg-blue-900 transition-all shadow-lg active:scale-95">
            {editando ? "💾 GUARDAR CAMBIOS EN EL ACTA" : "📜 REGISTRAR ACTA OFICIAL"}
          </button>
          {editando && <button onClick={() => setEditando(null)} className="w-full mt-2 text-red-500 font-bold text-xs hover:underline">CANCELAR EDICIÓN</button>}
        </form>
      )}

      {/* HISTORIAL */}
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
          <span>📁</span> Historial de Actas Guardadas
        </h2>
        {actas.length === 0 ? (
          <div className="bg-white p-10 text-center rounded-xl border border-dashed text-gray-400">Aún no se han registrado actas.</div>
        ) : (
          actas.map(acta => (
            <div key={acta.id} className="bg-white p-6 rounded-xl shadow-md border-l-8 border-blue-600 hover:shadow-lg transition-shadow">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">{acta.fecha} | {acta.hora}</p>
                  <h3 className="text-xl font-black text-blue-900">{acta.tema}</h3>
                </div>
                {esAdmin && (
                  <div className="flex gap-2">
                    <button onClick={() => { setEditando(acta.id); setNuevaActa(acta); window.scrollTo(0,0); }} className="bg-blue-50 text-blue-600 p-2 rounded-lg hover:bg-blue-100 transition-colors">✏️</button>
                    <button onClick={() => eliminarActa(acta.id)} className="bg-red-50 text-red-600 p-2 rounded-lg hover:bg-red-100 transition-colors">🗑️</button>
                  </div>
                )}
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm mb-4">
                <div className="bg-slate-50 p-4 rounded-lg border border-slate-100">
                  <p className="font-black text-slate-500 uppercase text-[10px] mb-2 tracking-widest">Objetivo:</p>
                  <p className="text-slate-700">{acta.objetivo}</p>
                </div>
                <div className="bg-slate-50 p-4 rounded-lg border border-slate-100">
                  <p className="font-black text-slate-500 uppercase text-[10px] mb-2 tracking-widest">Orden del día:</p>
                  <p className="text-slate-700">{acta.ordenDia}</p>
                </div>
                <div className="md:col-span-2 bg-blue-50 p-4 rounded-lg border border-blue-100">
                  <p className="font-black text-blue-800 uppercase text-[10px] mb-2 tracking-widest">Desarrollo de la sesión:</p>
                  <p className="text-slate-800 whitespace-pre-line leading-relaxed">{acta.desarrollo}</p>
                </div>
              </div>

              <div className="border-t pt-4">
                <p className="font-black text-gray-400 uppercase text-[10px] mb-3 tracking-widest">Lista de Asistencia:</p>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
                  {acta.asistencia.map((asist, i) => (
                    <div key={i} className="bg-gray-50 border px-3 py-2 rounded-lg text-xs flex justify-between items-center">
                      <span className="font-bold text-blue-700 uppercase">{asist.rol}</span>
                      <span className="text-gray-700">{asist.familiar}</span>
                      <span className="text-gray-400 text-[9px] italic">Ed: {asist.educador}</span>
                    </div>
                  ))}
                </div>
                <p className="mt-3 text-[10px] font-bold text-right text-slate-400 uppercase">Total presentes: {acta.asistencia.length}</p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default EscuelaFamiliar;