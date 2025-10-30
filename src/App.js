import { useState, useEffect } from 'react';
import { supabase } from './supabaseClient';

function App() {
  const [registros, setRegistros] = useState([]);
  const [index, setIndex] = useState(0);
  const [mostrarCompletados, setMostrarCompletados] = useState(false);

  useEffect(() => {
    cargarDatos();
  }, []);

  const cargarDatos = async () => {
    const { data, error } = await supabase
      .from('evangelios_adviento_navidad')
      .select('*')
      .order('id', { ascending: true });
    if (!error) setRegistros(data);
  };

  const actualizarCampo = (campo, valor) => {
    const nuevos = [...registros];
    nuevos[index][campo] = valor;
    setRegistros(nuevos);
  };

  const guardar = async () => {
    const registro = registros[index];
    const { error } = await supabase
      .from('evangelios_adviento_navidad')
      .update({
        referencia1: registro.referencia1,
        texto1: registro.texto1,
      })
      .eq('id', registro.id);
    if (!error) alert('Guardado');
  };

  const siguiente = () => {
    if (index < registros.length - 1) setIndex(index + 1);
  };

  const anterior = () => {
    if (index > 0) setIndex(index - 1);
  };

  const irARegistro = (id) => {
    const nuevoIndex = registros.findIndex((r) => r.id === id);
    if (nuevoIndex !== -1) {
      setIndex(nuevoIndex);
      setMostrarCompletados(false);
    }
  };

  if (registros.length === 0) return <p className="p-8 text-lg">Cargando registros...</p>;

  const actual = registros[index];
  const completados = registros.filter((r) => r.texto1 && r.texto1.trim() !== '');

  return (
    <div className="min-h-screen bg-gray-50 p-8 font-sans">
      <div className="bg-white shadow-xl rounded-xl p-8 space-y-8">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold text-purple-700">{actual.dia_liturgico}</h1>
          <p className="text-sm text-gray-500">ID: {actual.id}</p>
          <p className="text-lg text-gray-700 font-serif">Cita bíblica: {actual.cita_biblica}</p>
        </div>

        <div className="space-y-2">
          <label className="block text-gray-700 text-lg font-medium">Referencia</label>
          <textarea
            className="w-full border border-gray-300 rounded-lg px-4 py-3 text-base h-40 resize-none overflow-y-scroll bg-gray-100"
            value={actual.referencia1 || ''}
            onChange={(e) => actualizarCampo('referencia1', e.target.value)}
          />
        </div>

        <div className="space-y-2">
          <label className="block text-gray-700 text-lg font-medium">Texto</label>
          <textarea
            className="w-full border border-gray-300 rounded-lg px-4 py-3 text-base h-96 resize-none overflow-y-scroll font-serif bg-gray-100"
            value={actual.texto1 || ''}
            onChange={(e) => actualizarCampo('texto1', e.target.value)}
          />
        </div>

        <div className="flex justify-between items-center pt-4">
          <button onClick={anterior} className="text-base text-gray-600 hover:text-purple-700">← Anterior</button>
          <button onClick={guardar} className="bg-purple-700 text-white px-6 py-3 rounded-lg hover:bg-purple-800">Guardar</button>
          <button onClick={siguiente} className="text-base text-gray-600 hover:text-purple-700">Siguiente →</button>
        </div>

        <div className="pt-6">
          <button
            onClick={() => setMostrarCompletados(!mostrarCompletados)}
            className="text-base text-indigo-600 underline"
          >
            {mostrarCompletados ? 'Ocultar registros completados' : 'Consultar registros completados'}
          </button>

          {mostrarCompletados && (
            <div className="mt-4 space-y-2 max-h-64 overflow-y-auto border-t pt-4">
              {completados.map((r) => (
                <button
                  key={r.id}
                  onClick={() => irARegistro(r.id)}
                  className="block w-full text-left text-base text-gray-700 hover:text-purple-700"
                >
                  {r.dia_liturgico} — {r.cita_biblica}
                </button>
              ))}
              {completados.length === 0 && (
                <p className="text-base text-gray-500">No hay registros completados aún.</p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
