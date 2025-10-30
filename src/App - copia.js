import { useState, useEffect } from 'react';
import { supabase } from './supabaseClient';
import './App.css';

function App() {
  const [registros, setRegistros] = useState([]);
  const [form, setForm] = useState(null);

  useEffect(() => {
    cargarDatos();
  }, []);

  const cargarDatos = async () => {
    const { data, error } = await supabase.from('evangelios_adviento_navidad').select('*');
    if (!error) setRegistros(data);
  };

  const editar = (registro) => {
    setForm({ ...registro });
  };

  const guardar = async () => {
    const { error } = await supabase
      .from('evangelios_adviento_navidad')
      .update(form)
      .eq('id', form.id);
    if (!error) {
      alert('Registro actualizado');
      setForm(null);
      cargarDatos();
    }
  };

  return (
    <div className="container">
      <h1>Editor de Evangelios</h1>
      {form ? (
        <div className="formulario">
          <h2>{form.dia_liturgico}</h2>
          <p><strong>Cita bíblica:</strong> {form.cita_biblica}</p>
          {[1, 2, 3].map(n => (
            <div key={n}>
              <input
                type="text"
                placeholder={`Referencia ${n}`}
                value={form[`referencia${n}`] || ''}
                onChange={e => setForm({ ...form, [`referencia${n}`]: e.target.value })}
              />
              <textarea
                placeholder={`Texto ${n}`}
                value={form[`texto${n}`] || ''}
                onChange={e => setForm({ ...form, [`texto${n}`]: e.target.value })}
              />
            </div>
          ))}
          <button onClick={guardar}>Guardar</button>
          <button onClick={() => setForm(null)}>Cancelar</button>
        </div>
      ) : (
        <div className="lista">
          {registros.map(reg => (
            <div key={reg.id} className="tarjeta">
              <h3>{reg.dia_liturgico}</h3>
              <p>{reg.cita_biblica}</p>
              <button onClick={() => editar(reg)}>Editar</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;
