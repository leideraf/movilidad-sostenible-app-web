interface FiltroTiempoProps {
  filtroActual: 'dia' | 'semana' | 'mes';
  onFiltroChange: (filtro: 'dia' | 'semana' | 'mes') => void;
}

export default function FiltroTiempo({ filtroActual, onFiltroChange }: FiltroTiempoProps) {
  const opciones = [
    { valor: 'dia' as const, label: '📅 Día', icon: '📅' },
    { valor: 'semana' as const, label: '📊 Semana', icon: '📊' },
    { valor: 'mes' as const, label: '📈 Mes', icon: '📈' },
  ];

  return (
    <div className="bg-white rounded-lg shadow-md p-4 mb-6">
      <h3 className="text-sm font-semibold text-gray-700 mb-3">Período</h3>
      
      <div className="flex gap-2">
        {opciones.map((opcion) => (
          <button
            key={opcion.valor}
            onClick={() => onFiltroChange(opcion.valor)}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${
              filtroActual === opcion.valor
                ? 'bg-green-600 text-white shadow-md'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {opcion.icon} {opcion.label}
          </button>
        ))}
      </div>
    </div>
  );
}