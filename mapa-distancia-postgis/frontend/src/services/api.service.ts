// mapa-distancia-postgis/frontend/src/services/api.service.ts
import { Point } from '../types';

// Usa a variável de ambiente ou fallback para localhost
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001';

export async function getDbDistance(origin: Point, destination: Point): Promise<number> {
  const response = await fetch(`${API_BASE_URL}/api/calculate-distance`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ origin, destination }),
  });

  if (!response.ok) {
    throw new Error('Falha na comunicação com o servidor de cálculo.');
  }

  const data = await response.json();
  return data.distance;
}