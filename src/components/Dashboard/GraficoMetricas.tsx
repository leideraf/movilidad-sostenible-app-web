import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface DatosGrafico {
  dia: string;
  distancia?: number;
  tiempo?: number;
  emision?: number;
  puntos?: number;
}

interface GraficoMetricasProps {
  metrica: 'distancia' | 'tiempo' | 'emision' | 'puntos';
  datos: DatosGrafico[];
  isLoading?: boolean;
  calculos?: {
    puntos_totales?: number;
  } | null;
}

export default function GraficoMetricas({
  metrica,
  datos,
  isLoading = false,
  calculos,
}: GraficoMetricasProps) {
  const datosFinales = datos && datos.length > 0 ? datos : [];

  // Configuración por métrica
  const configuraciones = {
    distancia: {
      titulo: 'Distancia por Día',
      dataKey: 'distancia',
      unidad: 'km',
      color: '#10b981',
      labelY: 'km',
    },
    tiempo: {
      titulo: 'Tiempo en Transporte por Día',
      dataKey: 'tiempo',
      unidad: 'min',
      color: '#a855f7',
      labelY: 'minutos',
    },
    emision: {
      titulo: 'Emisión CO₂ por Día',
      dataKey: 'emision',
      unidad: 'kg',
      color: '#ef4444',
      labelY: 'kg CO₂',
    },
    puntos: {
      titulo: 'Puntos Acumulados',
      dataKey: 'puntos',
      unidad: 'pts',
      color: '#fbbf24',
      labelY: 'puntos',
    },
  };

  const config = configuraciones[metrica];

  if (isLoading) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6 h-96 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
      </div>
    );
  }

  // Si no hay datos, no mostrar gráfico
  if (!datosFinales || datosFinales.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-lg font-bold text-gray-900 mb-4">{config.titulo}</h3>
        <div className="flex items-center justify-center h-64">
          <p className="text-gray-500">No hay datos disponibles</p>
        </div>
      </div>
    );
  }

  // Para puntos, mostrar un resumen especial
  if (metrica === 'puntos') {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-lg font-bold text-gray-900 mb-4">{config.titulo}</h3>
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <p className="text-6xl font-bold text-yellow-500">{calculos?.puntos_totales || 0}</p>
            <p className="text-gray-600 mt-2">Puntos totales acumulados</p>
          </div>
        </div>

        <div className="mt-4 text-sm text-gray-600">
          <p>
            Promedio diario: <span className="font-bold text-yellow-600">
              {(datosFinales.reduce((sum, d) => sum + (d.puntos || 0), 0) / datosFinales.length).toFixed(0)} pts
            </span>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h3 className="text-lg font-bold text-gray-900 mb-4">{config.titulo}</h3>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={datosFinales}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
          <XAxis dataKey="dia" stroke="#666" />
          <YAxis stroke="#666" label={{ value: config.labelY, angle: -90, position: 'insideLeft' }} />
          <Tooltip
            contentStyle={{ backgroundColor: '#f5f5f5', border: '1px solid #ddd' }}
            formatter={(value) => `${value} ${config.unidad}`}
          />
          <Legend />
          <Bar
            dataKey={config.dataKey}
            fill={config.color}
            name={`${config.titulo.split(' ')[0]} (${config.unidad})`}
            radius={[8, 8, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>

      <div className="mt-4 text-sm text-gray-600">
        <p>
          Promedio: <span className="font-bold" style={{ color: config.color }}>
            {(datosFinales.reduce((sum, d) => sum + (d[config.dataKey as keyof DatosGrafico] as number || 0), 0) / datosFinales.length).toFixed(2)} {config.unidad}
          </span>
        </p>
      </div>
    </div>
  );
}