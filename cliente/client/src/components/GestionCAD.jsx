import React, { useEffect, useState } from 'react';

const GestionCAD = ({ usuario }) => {
  const [actas, setActas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editando, setEditando] = useState(null);
  const [nuevaActa, setNuevaActa] = useState({ 
    alumno_id: '', 
    especialista: '', 
    diagnostico_preliminar: '', 
    acuerdos_cad: '', 
    recomendaciones: '' 
  });

  const esAdmin = usuario?.rol?.toLowerCase() === 'admin';

  useEffect(() => { cargarActas(); }, []);

  const cargarActas = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/cad');
      const data = await res.json();
      setActas(data);
      setLoading(false);
    } catch (e) { console.error("Error RF 38:", e); }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const metodo = editando ? 'PUT' : 'POST';
    const url = editando ? `http://localhost:5000/api/cad/${editando}` : 'http://localhost:5000/api/cad';

    await fetch(url, {
      method: metodo,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(nuevaActa)
    });
    
    setNuevaActa({ alumno_id: '', especialista: '', diagnostico_preliminar: '', acuerdos_cad: '', recomendaciones: '' });
    setEditando(null);
    cargarActas();
  };

  const eliminarActa = async (id) => {
    if (window.confirm("¿Confirma la eliminación del Acta CAD? (RF 40)")) {
      await fetch(`http://localhost:5000/api/cad/${id}`, { method: 'DELETE' });
      cargarActas();
    }
  };

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <header className="mb-10">
        <h1 className="text-3xl font-black text-slate-800 flex items-center gap-3">
          <span className="bg-red-100 p-2 rounded-lg">🩺</span> 
          CAD: Comisión de Apoyo al Diagnóstico
        </h1>
        <p className="text-slate-500 mt-2 italic">Seguimiento clínico y psicopedagógico especializado.</p>
      </header>

      {/* RF 37 y 39: Crear y Actualizar */}
      {esAdmin && (
        <form onSubmit={handleSubmit} className="bg-white p-8 rounded-3xl shadow-xl border border-red-50 mb-12 grid grid-cols-2 gap-6">
          <h2 className="col-span-2 text-sm font-black text-red-600 uppercase tracking-widest">Panel del Consejo Especialista</h2>
          <input className="p-3 border rounded-xl" placeholder="ID del Alumno" value={nuevaActa.alumno_id} onChange={e => setNuevaActa({...nuevaActa, alumno_id: e.target.value})} required />
          <input className="p-3 border rounded-xl" placeholder="Especialista a Cargo" value={nuevaActa.especialista} onChange={e => setNuevaActa({...nuevaActa, especialista: e.target.value})} required />
          <textarea className="col-span-2 p-3 border rounded-xl" placeholder="Diagnóstico Preliminar" rows="2" value={nuevaActa.diagnostico_preliminar} onChange={e => setNuevaActa({...nuevaActa, diagnostico_preliminar: e.target.value})} />
          <textarea className="col-span-2 p-3 border rounded-xl bg-red-50" placeholder="Acuerdos de la Comisión (Recomendaciones Técnicas)" rows="3" value={nuevaActa.acuerdos_cad} onChange={e => setNuevaActa({...nuevaActa, acuerdos_cad: e.target.value})} />
          <button className={`col-span-2 py-4 rounded-2xl font-black text-white shadow-lg transition-all ${editando ? 'bg-amber-500' : 'bg-red-600 hover:bg-red-700'}`}>
            {editando ? '💾 ACTUALIZAR ACTA CAD' : '➕ REGISTRAR ACTA CAD'}
          </button>
        </form>
      )}

      {/* RF 38: Leer Actas */}
      <div className="grid grid-cols-1 gap-6">
        {actas.map(acta => (
          <div key={acta.id} className="bg-white border-l-8 border-red-500 p-6 rounded-2xl shadow-sm hover:shadow-md transition">
            <div className="flex justify-between items-start">
              <div>
                <h4 className="font-bold text-slate-800 text-lg uppercase">Expediente CAD #{acta.id} - Alumno: {acta.alumno_id}</h4>
                <p className="text-xs text-red-500 font-bold">FECHA: {acta.createdAt?.split('T')[0]}</p>
              </div>
              {esAdmin && (
                <div className="flex gap-3">
                  <button onClick={() => { setEditando(acta.id); setNuevaActa(acta); window.scrollTo(0,0); }} className="text-amber-500 hover:scale-110">✏️</button>
                  <button onClick={() => eliminarActa(acta.id)} className="text-red-400 hover:scale-110">🗑️</button>
                </div>
              )}
            </div>
            <div className="mt-4 grid md:grid-cols-2 gap-4">
              <div className="bg-slate-50 p-4 rounded-xl">
                <p className="text-[10px] font-bold text-slate-400 uppercase">Diagnóstico y Análisis:</p>
                <p className="text-sm text-slate-700">{acta.diagnostico_preliminar}</p>
              </div>
              <div className="bg-red-50 p-4 rounded-xl border border-red-100">
                <p className="text-[10px] font-bold text-red-400 uppercase">Acuerdos Técnicos (CAD):</p>
                <p className="text-sm text-slate-800 font-medium italic">{acta.acuerdos_cad}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GestionCAD;