// mapa-distancia-postgis/frontend/src/App.tsx
import React from 'react';
import MapComponent from './components/MapComponent';
import { useDistanceCalculator } from './hooks/useDistanceCalculator';
import './App.css';

const speedOptions = [
  { label: 'Caminhando', value: '5' },
  { label: 'Bicicleta', value: '15' },
  { label: 'Carro (Cidade)', value: '60' },
  { label: 'Carro (Estrada)', value: '100' },
  { label: 'Personalizada', value: 'custom' },
];

const App: React.FC = () => {
  // Usando o Custom Hook refatorado
  const {
    origin,
    destination,
    results,
    isLoading,
    error,
    selectedSpeed,
    customSpeed,
    setSelectedSpeed,
    setCustomSpeed,
    handleMapClick,
    clearSelection,
    recalculateTimeOnly
  } = useDistanceCalculator();

  const handleSpeedChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const val = e.target.value;
    setSelectedSpeed(val);
    recalculateTimeOnly(val, customSpeed);
  };

  const handleCustomSpeedChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setCustomSpeed(val);
    recalculateTimeOnly(selectedSpeed, val);
  };

  const openGoogleMaps = () => {
    if (!origin || !destination) return;
    
    const url = `https://www.google.com/maps/dir/?api=1&origin=${origin.lat},${origin.lng}&destination=${destination.lat},${destination.lng}&travelmode=driving`;
    
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const formatTime = (hours: number) => {
    if (isNaN(hours) || hours < 0) return '--';
    const totalMin = hours * 60;
    if (totalMin < 1) return '< 1 min';
    const h = Math.floor(totalMin / 60);
    const m = Math.round(totalMin % 60);
    return h > 0 ? `${h}h ${m}min` : `${m}min`;
  };

  return (
    <div className="App">
      <h1>Calculadora de Distância Geodésica</h1>
      <p className="instructions">
        {!origin 
          ? 'Clique no mapa para definir a ORIGEM.' 
          : !destination 
            ? 'Clique no mapa para definir o DESTINO.' 
            : 'Cálculo realizado. Clique em "Limpar" para reiniciar.'}
      </p>

      <MapComponent
        origin={origin}
        destination={destination}
        onMapClick={handleMapClick}
      />

      <div className="controls-container">
        <div className="action-buttons">
          <button onClick={clearSelection} disabled={!origin}>
            Limpar Seleção
          </button>
        </div>
      </div>

      {isLoading && <p className="loading">Calculando rotas e distâncias no servidor...</p>}
      {error && <p className="error">Erro: {error}</p>}

      {results && !isLoading && (
        <div className="results-container">
          <h2>Distâncias Calculadas</h2>
          <div className="results-grid">
            <div className="result-card">
              <h3>PostGIS (Oficial)</h3>
              <p><strong>{results.dbDistance.toFixed(2)} km</strong></p>
              <p className="description">Cálculo geodésico preciso via Banco de Dados.</p>
            </div>
            
            <div className="result-card">
              <h3>Haversine (Ref.)</h3>
              <p><strong>{results.haversineDistance.toFixed(2)} km</strong></p>
              <p className="description">Fórmula esférica calculada no navegador.</p>
            </div>

            <div className="result-card">
              <h3>Euclidiana (Ref.)</h3>
              <p><strong>{results.euclideanDistance.toFixed(2)} km</strong></p>
              <p className="description">Cálculo plano simples (menos preciso).</p>
            </div>
          </div>

          <h2>Estimativa de Tempo</h2>
          <div className="results-grid">
            <div className="result-card">
              <div className="speed-selector">
                <label>Velocidade:</label>
                <select value={selectedSpeed} onChange={handleSpeedChange}>
                  {speedOptions.map(o => (
                    <option key={o.value} value={o.value}>{o.label}</option>
                  ))}
                </select>
                {selectedSpeed === 'custom' && (
                  <input 
                    type="number" 
                    value={customSpeed} 
                    onChange={handleCustomSpeedChange}
                    style={{width: '60px', marginLeft: '10px'}}
                  />
                )}
              </div>
              <p className="time-result">Tempo Estimado: {formatTime(results.dbTime)}</p>
            </div>

            <div className="result-card">
              <h3>Comparar com Real</h3>
              <p>Veja a rota real de trânsito:</p>
              <button onClick={openGoogleMaps} className="google-maps-button">
                Abrir no Google Maps
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;