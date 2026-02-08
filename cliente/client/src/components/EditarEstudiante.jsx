import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const EditarEstudiante = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    nombre_apellido: '',
    edad: '',
    sexo: '',
    grado: '',
    maestro: '',
    diagnostico: '',
    socializar: '',
    comunicacion_lenguaje: '', // Campo unificado
    conducta: '',
    escolalia: '',
    responsable: '',
    tipo_familia: ''
  });

  useEffect(() => {
    fetch(`http://localhost:5000/api/estudiantes/${id}`)
      .then(res => res.json())
      .then(data => setFormData(data))
      .catch(err => console.error("Error al cargar:", err));
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    // VALIDACIÓN: Nombre sin números
    if (name === 'nombre_apellido') {
      const soloLetras = value.replace(/[0-9]/g, '');
      setFormData({ ...formData, [name]: soloLetras });
      return;
    }

    // VALIDACIÓN: Edad solo números y hasta 15
    if (name === 'edad') {
      const soloNumeros = value.replace(/\D/g, '');
      if (soloNumeros !== '' && parseInt(soloNumeros) > 15) return;
      setFormData({ ...formData, [name]: soloNumeros });
      return;
    }

    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Permitir actualizaciones parciales: el backend normaliza strings vacíos a null

    try {
      const res = await fetch(`http://localhost:5000/api/estudiantes/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        alert("✅ Expediente actualizado correctamente");
        navigate(`/estudiante/${id}`);
      }
    } catch (error) {
      alert("❌ Error al actualizar");
    }
  };

  return (
    <div className="p-8 bg-gray-100 min-h-screen">
      <div className="max-w-5xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden">
        {/* Cabecera de Edición */}
        <div className="bg-slate-800 p-8 text-white flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-black uppercase tracking-tight">Editar Expediente</h1>
            <p className="text-blue-400 font-bold text-xs mt-1 underline">ID Alumno: {id}</p>
          </div>
          <span className="text-4xl">✏️</span>
        </div>
        
        <form onSubmit={handleSubmit} className="p-8 space-y-10">
          
          {/* I. INFORMACIÓN BÁSICA */}
          <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="col-span-full border-b pb-2">
              <h3 className="text-blue-600 font-black text-xs uppercase tracking-widest">I. Datos Personales</h3>
            </div>
            <div className="flex flex-col gap-1 md:col-span-2">
              <label className="text-xs font-bold text-gray-500 uppercase ml-1">Nombre Completo</label>
              <input name="nombre_apellido" value={formData.nombre_apellido} onChange={handleChange} className="border p-3 rounded-xl bg-gray-50 focus:ring-2 focus:ring-blue-500 outline-none font-medium" />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-xs font-bold text-gray-500 uppercase ml-1">Edad (Máx 15)</label>
              <input name="edad" value={formData.edad} onChange={handleChange} className="border p-3 rounded-xl bg-gray-50 focus:ring-2 focus:ring-blue-500 outline-none font-medium" />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-xs font-bold text-gray-500 uppercase ml-1">Sexo</label>
              <select name="sexo" value={formData.sexo} onChange={handleChange} className="border p-3 rounded-xl bg-gray-50 font-medium">
                <option value="Masculino">Masculino</option>
                <option value="Femenino">Femenino</option>
                <option value="No Especificado">No Especificado</option>
              </select>
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-xs font-bold text-gray-500 uppercase ml-1">Grado Escolar</label>
              <select name="grado" value={formData.grado} onChange={handleChange} className="border p-3 rounded-xl bg-gray-50 font-medium">
                {['1ro', '2do', '3ro', '4to', '5to', '6to', '7mo', '8vo', '9no'].map(g => (
                  <option key={g} value={g}>{g} Grado</option>
                ))}
              </select>
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-xs font-bold text-gray-500 uppercase ml-1">Maestro a Cargo</label>
              <input name="maestro" value={formData.maestro} onChange={handleChange} className="border p-3 rounded-xl bg-gray-50 focus:ring-2 focus:ring-blue-500 outline-none font-medium" />
            </div>
          </section>

          {/* II. ENTORNO FAMILIAR */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="col-span-full border-b pb-2">
              <h3 className="text-purple-600 font-black text-xs uppercase tracking-widest">II. Entorno Familiar</h3>
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-xs font-bold text-gray-500 uppercase ml-1">Tutor / Responsable</label>
              <input name="responsable" value={formData.responsable} onChange={handleChange} className="border p-3 rounded-xl bg-gray-50 focus:ring-2 focus:ring-purple-500 outline-none" />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-xs font-bold text-gray-500 uppercase ml-1">Tipo de Familia</label>
              <select name="tipo_familia" value={formData.tipo_familia} onChange={handleChange} className="border p-3 rounded-xl bg-gray-50">
                <option value="Nuclear">Nuclear</option>
                <option value="Extendida">Extendida</option>
                <option value="Monoparental">Monoparental</option>
                <option value="Reconstituida">Reconstituida</option>
              </select>
            </div>
            <div className="col-span-full flex flex-col gap-1">
              <label className="text-xs font-bold text-gray-500 uppercase ml-1">Diagnóstico Clínico</label>
              <textarea name="diagnostico" value={formData.diagnostico} onChange={handleChange} className="border p-3 rounded-xl bg-gray-50 h-24 resize-none focus:ring-2 focus:ring-purple-500 outline-none" />
            </div>
          </section>

          {/* III. EVALUACIÓN TÉCNICA (SELECTORES) */}
          <section className="bg-slate-900 p-8 rounded-3xl text-white shadow-xl">
            <h3 className="font-black text-amber-400 text-xs mb-6 uppercase tracking-[0.2em]">III. Actualización de Áreas Diagnósticas</h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              
              <div className="flex flex-col gap-2">
                <label className="text-[10px] font-bold text-slate-400 uppercase">Socialización</label>
                <select name="socializar" value={formData.socializar} onChange={handleChange} className="p-2 rounded-lg bg-slate-800 border border-slate-700 text-sm font-bold text-blue-400">
                  <option value="Sí">Sí se socializa</option>
                  <option value="No">No se socializa</option>
                </select>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-[10px] font-bold text-slate-400 uppercase">Comunicación / Lenguaje</label>
                <select name="comunicacion_lenguaje" value={formData.comunicacion_lenguaje} onChange={handleChange} className="p-2 rounded-lg bg-slate-800 border border-slate-700 text-sm font-bold text-emerald-400">
                  <option value="Instrumental">Instrumental</option>
                  <option value="Verbal">Verbal</option>
                  <option value="No Verbal">No Verbal</option>
                </select>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-[10px] font-bold text-slate-400 uppercase">Estado Conductual</label>
                <select name="conducta" value={formData.conducta} onChange={handleChange} className="p-2 rounded-lg bg-slate-800 border border-slate-700 text-sm font-bold text-red-400">
                  <option value="Afectada">Afectada</option>
                  <option value="No Afectada">No Afectada</option>
                </select>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-[10px] font-bold text-slate-400 uppercase">Presencia Escolalia</label>
                <select name="escolalia" value={formData.escolalia} onChange={handleChange} className="p-2 rounded-lg bg-slate-800 border border-slate-700 text-sm font-bold text-amber-400">
                  <option value="Sí">Sí</option>
                  <option value="No">No</option>
                </select>
              </div>

            </div>
          </section>

          {/* ACCIONES */}
          <div className="flex gap-4 pt-6">
            <button type="submit" className="flex-1 bg-green-600 text-white font-black py-5 rounded-2xl hover:bg-green-700 shadow-xl transition-all uppercase tracking-widest text-sm">
              Guardar Cambios Actualizados
            </button>
            <button type="button" onClick={() => navigate(-1)} className="px-10 bg-gray-200 text-gray-600 font-bold py-5 rounded-2xl hover:bg-gray-300 transition-all text-sm uppercase">
              Cancelar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditarEstudiante;