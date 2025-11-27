// frontend/src/types/index.ts
export interface Point {
  lat: number;
  lng: number;
}

// Interface reflete todos os cálculos de distância
export interface DistanceData {
  dbDistance: number;         // Distância PostGIS (Elipsoidal) em km
  haversineDistance: number;  // Distância Haversine (Esférica) em km
  euclideanDistance: number;  // Distância Euclidiana (Plana) em km
  dbTime: number;             // Tempo em horas (baseado na distância PostGIS)
}