import { useState, useEffect } from 'react';

export default function App() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchWeather = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/weather');
      const json = await res.json();
      setData(json);
    } catch (e) {
      console.error(e);
    }
    setLoading(false);
  };

  useEffect(() => { fetchWeather(); }, []);

  return (
    <div style={{ fontFamily: 'sans-serif', maxWidth: 600, margin: '40px auto', padding: '0 20px' }}>
      <h1 style={{ color: '#2563eb' }}>🌤 Weather Dashboard</h1>
      <p style={{ color: '#666' }}>Microservices · Docker · Kubernetes</p>
      <button onClick={fetchWeather} style={{ background: '#2563eb', color: '#fff', border: 'none', padding: '8px 20px', borderRadius: 6, cursor: 'pointer', marginBottom: 24 }}>
        {loading ? 'Chargement...' : 'Actualiser'}
      </button>
      <div style={{ display: 'grid', gap: 16 }}>
        {data.map(d => (
          <div key={d.city} style={{ background: '#f1f5f9', borderRadius: 12, padding: '20px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ fontWeight: 700, fontSize: 20 }}>{d.city}</div>
              <div style={{ color: '#666' }}>{d.condition}</div>
            </div>
            <div style={{ fontSize: 36, fontWeight: 700, color: '#2563eb' }}>{d.temp}°C</div>
          </div>
        ))}
      </div>
    </div>
  );
}
