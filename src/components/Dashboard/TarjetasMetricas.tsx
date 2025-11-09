import { useState, useEffect } from 'react';

interface TarjetasMetricasProps {
  distanciaDiaria: number;
  tiempoDiario: number;
  puntosTotales: number;
  emisionCO2Diaria: number;
  filtro: 'dia' | 'semana' | 'mes';
}

export default function TarjetasMetricas({
  distanciaDiaria,
  tiempoDiario,
  puntosTotales,
  emisionCO2Diaria,
  filtro,
}: TarjetasMetricasProps) {
  const [metricas, setMetricas] = useState({
    distancia: 0,
    tiempo: 0,
    puntos: 0,
    emision: 0,
  });

  useEffect(() => {
    // Calcular métricas según el filtro
    let multiplicador = 1;
    if (filtro === 'semana') multiplicador = 7;
    if (filtro === 'mes') multiplicador = 30;

    setMetricas({
      distancia: distanciaDiaria * multiplicador,
      tiempo: tiempoDiario * multiplicador,
      puntos: puntosTotales,
      emision: emisionCO2Diaria * multiplicador,
    });
  }, [distanciaDiaria, tiempoDiario, puntosTotales, emisionCO2Diaria, filtro]);

  const tarjetas = [
    {
      titulo: 'Distancia',
      valor: metricas.distancia.toFixed(2),
      unidad: 'km',
      icon: '📍',
      color: 'bg-blue-100 text-blue-800',
    },
    {
      titulo: 'Tiempo',
      valor: Math.floor(metricas.tiempo),
      unidad: 'min',
      icon: '⏱️',
      color: 'bg-purple-100 text-purple-800',
    },
    {
      titulo: 'Puntos',
      valor: metricas.puntos,
      unidad: 'pts',
      icon: '⭐',
      color: 'bg-yellow-100 text-yellow-800',
    },
    {
      titulo: 'CO₂ Ahorrado',
      valor: metricas.emision.toFixed(2),
      unidad: 'kg',
      icon: '🌱',
      color: 'bg-green-100 text-green-800',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {tarjetas.map((tarjeta, index) => (
        <div
          key={index}
          className="bg-white rounded-lg shadow-md p-6 border-l-4 border-green-500"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-gray-600">{tarjeta.titulo}</h3>
            <span className="text-2xl">{tarjeta.icon}</span>
          </div>
          
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold text-gray-900">
              {tarjeta.valor}
            </span>
            <span className="text-sm font-medium text-gray-500">{tarjeta.unidad}</span>
          </div>

          <div className={`mt-4 px-3 py-1 rounded-full text-xs font-semibold w-fit ${tarjeta.color}`}>
            Por {filtro}
          </div>
        </div>
      ))}
    </div>
  );
}