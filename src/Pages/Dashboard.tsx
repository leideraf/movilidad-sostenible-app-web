import { useState, useEffect } from 'react';
import TarjetasMetricas from '../components/Dashboard/TarjetasMetricas';
import FiltroTiempo from '../components/Dashboard/FiltroTiempo';
import SelectorMetricas from '../components/Dashboard/SelectorMetricas';
import GraficoMetricas from '../components/Dashboard/GraficoMetricas';
import { getCalculosTotales } from '../services/dashboardService';

interface CalculosTotales {
  id: number;
  id_usuario: number;
  emision_emitida_co2_diaria: number;
  emision_compensada_co2_diaria: number;
  distancia_diaria: number;
  tiempo_diario: number;
  puntos_totales: number;
  creado_en: string;
  actualizado_en: string;
}

export default function Dashboard() {
  const [filtro, setFiltro] = useState<'dia' | 'semana' | 'mes'>('dia');
  const [metrica, setMetrica] = useState<'distancia' | 'tiempo' | 'puntos' | 'emision'>('distancia');
  const [calculos, setCalculos] = useState<CalculosTotales | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchCalculos();
  }, []);

  const fetchCalculos = async () => {
    try {
      setIsLoading(true);
      setError(null);
      const data = await getCalculosTotales();
      
      if (data.success && data.data) {
        setCalculos(data.data);
      } else {
        setError('No hay datos disponibles');
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Error desconocido';
      setError(errorMessage);
      console.error('Error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  // Datos vacíos por defecto - solo se llenan si hay datos reales
  const datosGrafico: { dia: string; distancia?: number; tiempo?: number; emision?: number; puntos?: number }[] = [];

  return (
    <div className="space-y-6">
      {/* Título */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-2">
          Sección principal para la visualización de métricas globales y resultados generales.
        </p>
      </div>

      {/* Error */}
      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
          {error}
        </div>
      )}

      {/* Filtro de tiempo */}
      <FiltroTiempo filtroActual={filtro} onFiltroChange={setFiltro} />

      {/* Selector de métricas */}
      <SelectorMetricas metricaActual={metrica} onMetricaChange={setMetrica} />

      {/* Tarjetas de métricas */}
      {isLoading ? (
        <div className="flex justify-center items-center h-32">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
        </div>
      ) : calculos ? (
        <TarjetasMetricas
          distanciaDiaria={calculos.distancia_diaria}
          tiempoDiario={calculos.tiempo_diario}
          puntosTotales={calculos.puntos_totales}
          emisionCO2Diaria={calculos.emision_emitida_co2_diaria}
          filtro={filtro}
        />
      ) : (
        <div className="bg-blue-100 border border-blue-400 text-blue-700 px-4 py-3 rounded">
          No hay datos de emisión registrados aún. Completa tu perfil para ver tus métricas.
        </div>
      )}

      {/* Gráfico - Solo si hay datos */}
      {calculos ? (
        <GraficoMetricas 
          metrica={metrica} 
          datos={datosGrafico} 
          isLoading={isLoading}
          calculos={calculos}
        />
      ) : null}
    </div>
  );
}