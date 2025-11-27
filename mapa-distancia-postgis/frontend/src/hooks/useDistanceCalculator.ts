// mapa-distancia-postgis/frontend/src/hooks/useDistanceCalculator.ts
import { useState } from 'react';
import { Point, DistanceData } from '../types';
import { getDbDistance } from '../services/api.service';
import { 
  calculateTravelTime, 
  calculateHaversineDistance, 
  calculateEuclideanDistance 
} from '../utils/calculations';

export const useDistanceCalculator = () => {
  const [origin, setOrigin] = useState<Point | null>(null);
  const [destination, setDestination] = useState<Point | null>(null);
  const [results, setResults] = useState<DistanceData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedSpeed, setSelectedSpeed] = useState<string>('60'); // Padrão: Carro (Cidade)
  const [customSpeed, setCustomSpeed] = useState<string>('30');

  const getEffectiveSpeed = (currentSelected: string, currentCustom: string): number => {
    if (currentSelected === 'custom') {
      const parsed = parseFloat(currentCustom);
      return (!isNaN(parsed) && parsed > 0) ? parsed : 1;
    }
    const parsed = parseFloat(currentSelected);
    return (!isNaN(parsed) && parsed > 0) ? parsed : 1;
  };

  const fetchDistances = async (org: Point, dest: Point) => {
    setIsLoading(true);
    setError(null);
    setResults(null);
    
    try {
      // Paralelizando os cálculos locais para garantir performance, embora sejam síncronos
      const haversinePromise = Promise.resolve(calculateHaversineDistance(org.lat, org.lng, dest.lat, dest.lng));
      const euclideanPromise = Promise.resolve(calculateEuclideanDistance(org.lat, org.lng, dest.lat, dest.lng));
      const dbPromise = getDbDistance(org, dest);

      const [haversineMeters, euclideanMeters, dbMeters] = await Promise.all([
        haversinePromise, 
        euclideanPromise, 
        dbPromise
      ]);

      const speed = getEffectiveSpeed(selectedSpeed, customSpeed);
      const timeHours = calculateTravelTime(dbMeters, speed);

      setResults({
        dbDistance: dbMeters / 1000,
        haversineDistance: haversineMeters / 1000,
        euclideanDistance: euclideanMeters / 1000,
        dbTime: timeHours,
      });

    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : 'Erro desconhecido');
    } finally {
      setIsLoading(false);
    }
  };

  const handleMapClick = (point: Point) => {
    if (isLoading) return;

    if (!origin || (origin && destination)) {
      // Iniciar nova seleção
      setOrigin(point);
      setDestination(null);
      setResults(null);
      setError(null);
    } else {
      // Completar seleção
      setDestination(point);
      fetchDistances(origin, point);
    }
  };

  const recalculateTimeOnly = (newSpeedVal: string, newCustomVal: string) => {
    if (!results?.dbDistance) return;
    
    const speed = getEffectiveSpeed(newSpeedVal, newCustomVal);
    const newTime = calculateTravelTime(results.dbDistance * 1000, speed);
    
    setResults(prev => prev ? { ...prev, dbTime: newTime } : null);
  };

  const clearSelection = () => {
    setOrigin(null);
    setDestination(null);
    setResults(null);
    setError(null);
  };

  return {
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
  };
};