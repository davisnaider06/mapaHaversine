// frontend/src/utils/calculations.ts
import { Point } from '../types';

/**
 * Converte graus para radianos
 */
function toRad(value: number): number {
  return (value * Math.PI) / 180;
}

/**
 * Calcula o tempo de viagem em horas.
 * @param distanceMeters Distância em metros.
 * @param speedKmh Velocidade em km/h.
 * @returns Tempo em horas.
 */
export const calculateTravelTime = (distanceMeters: number, speedKmh: number): number => {
  if (speedKmh <= 0) return 0;
  const distanceKm = distanceMeters / 1000;
  return distanceKm / speedKmh;
};

/**
 * Calcula a distância entre dois pontos usando a fórmula de Haversine (modelo esférico).
 * @returns Distância em metros.
 */
export const calculateHaversineDistance = (lat1: number, lng1: number, lat2: number, lng2: number): number => {
  const R = 6371000; // Raio da Terra em metros (esfera)
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lng2 - lng1);
  const radLat1 = toRad(lat1);
  const radLat2 = toRad(lat2);

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(radLat1) * Math.cos(radLat2) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const distance = R * c; // Distância em metros
  return distance;
};

/**
 * Calcula a distância entre dois pontos usando a fórmula Euclidiana (modelo planar).
 * Esta é uma aproximação que trata lat/lon como coordenadas cartesianas X/Y.
 * É matematicamente incorreta para geografia, mas serve para comparação.
 * @returns Distância "Euclidiana" em metros.
 */
export const calculateEuclideanDistance = (lat1: number, lng1: number, lat2: number, lng2: number): number => {
  const R = 6371000; // Raio da Terra em metros
  
  // Usamos a média da latitude para uma conversão mais "justa" de longitude
  const avgLatRad = toRad((lat1 + lat2) / 2);

  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lng2 - lng1);

  // Convertendo diferenças de grau (em radianos) para distâncias (em metros)
  const y = dLat * R;
  const x = dLon * Math.cos(avgLatRad) * R;

  // Fórmula Euclidiana (Pitágoras)
  const distance = Math.sqrt(x * x + y * y);
  return distance;
};