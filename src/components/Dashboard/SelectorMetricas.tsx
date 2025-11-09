interface SelectorMetricasProps {
  metricaActual: 'distancia' | 'tiempo' | 'puntos' | 'emision';
  onMetricaChange: (metrica: 'distancia' | 'tiempo' | 'puntos' | 'emision') => void;
}

export default function SelectorMetricas({
  metricaActual,
  onMetricaChange,
}: SelectorMetricasProps) {
  const metricas = [
    { id: 'distancia', label: 'Distancia' },
    { id: 'tiempo', label: 'Tiempo' },
    { id: 'puntos', label: 'Puntos' },
    { id: 'emision', label: 'CO₂ ahorrado' },
  ] as const;

  return (
    <div className="bg-white rounded-lg shadow-md p-4 mb-6">
      <div className="flex gap-2 flex-wrap">
        {metricas.map((metrica) => (
          <button
            key={metrica.id}
            onClick={() => onMetricaChange(metrica.id)}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${
              metricaActual === metrica.id
                ? 'bg-green-600 text-white shadow-md'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {metrica.label}
          </button>
        ))}
      </div>
    </div>
  );
}