import { useState, useEffect } from 'react';
import tipoTransporteService from '../../services/tipo_transporte';

interface TipoTransporte {
  id: number;
  tipo_transporte: string;
  tipo_combustible: string;
  emision_co2: number;
  velocidad_promedio: number;
  creado_en: string;
  actualizado_en: string;
}

interface TablaCO2Props {
  searchTerm?: string;
  onEdit?: (tipo: TipoTransporte) => void;
  refreshKey?: number;
}

export default function TablaCO2({ searchTerm = '', onEdit, refreshKey = 0 }: TablaCO2Props) {
  const [tipos, setTipos] = useState<TipoTransporte[]>([]);
  const [tiposFiltrados, setTiposFiltrados] = useState<TipoTransporte[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<number | null>(null);

  useEffect(() => {
    fetchTipos();
  }, [refreshKey]);

  useEffect(() => {
    if (searchTerm.trim() === '') {
      setTiposFiltrados(tipos);
    } else {
      const filtered = tipos.filter(
        (tipo) =>
          tipo.tipo_transporte.toLowerCase().includes(searchTerm.toLowerCase()) ||
          tipo.tipo_combustible.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setTiposFiltrados(filtered);
    }
  }, [searchTerm, tipos]);

  const fetchTipos = async () => {
    try {
      setIsLoading(true);
      setError(null);

      const response = await tipoTransporteService.listarTiposTransporte();

      console.log('🔍 Respuesta del backend:', response);

      if (response && response.data && Array.isArray(response.data)) {
        const tiposMap = (response.data as unknown[]).map((t: unknown) => {
          const tipo = t as Record<string, unknown>;
          return {
            id: Number(tipo.id),
            tipo_transporte: String(tipo.tipo_transporte || ''),
            tipo_combustible: String(tipo.tipo_combustible || ''),
            emision_co2: Number(tipo.emision_co2 || 0),
            velocidad_promedio: Number(tipo.velocidad_promedio || 0),
            creado_en: tipo.creado_en ? String(tipo.creado_en) : '',
            actualizado_en: tipo.actualizado_en ? String(tipo.actualizado_en) : '',
          } as TipoTransporte;
        });

        console.log('✅ Tipos mapeados:', tiposMap);

        setTipos(tiposMap);
        setTiposFiltrados(tiposMap);
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Error desconocido';
      setError(errorMessage);
      console.error('Error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleEdit = (tipo: TipoTransporte) => {
    if (onEdit) {
      onEdit(tipo);
    }
  };

  const handleDelete = async (tipoId: number, tipoNombre: string) => {
    if (!window.confirm(`¿Estás seguro de que deseas eliminar "${tipoNombre}"?`)) {
      return;
    }

    setDeletingId(tipoId);

    try {
      const response = await tipoTransporteService.eliminarTipoTransporte(tipoId);
      console.log('✅ Tipo eliminado:', response);
      fetchTipos();
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Error desconocido';
      setError(`Error al eliminar: ${errorMessage}`);
      console.error('Error:', err);
    } finally {
      setDeletingId(null);
    }
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-96">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden flex flex-col h-full">
      {/* Mensaje de error */}
      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3">
          ❌ {error}
        </div>
      )}

      {/* Header de la tabla */}
      <div className="bg-green-600 text-white px-6 py-4 flex-shrink-0">
        <h2 className="text-xl font-bold">Tipos de Transporte</h2>
        <p className="text-sm text-green-100">
          Total: {tiposFiltrados.length} de {tipos.length} tipos
        </p>
      </div>

      {/* Tabla con scroll */}
      <div className="flex-1 overflow-hidden flex flex-col">
        {tiposFiltrados.length === 0 ? (
          <div className="flex-1 flex items-center justify-center">
            <p className="text-gray-500 text-center py-8">
              {tipos.length === 0
                ? 'No hay tipos de transporte registrados'
                : 'No se encontraron tipos que coincidan con la búsqueda'}
            </p>
          </div>
        ) : (
          <div className="overflow-y-auto" style={{ maxHeight: '400px' }}>
            <table className="w-full">
              <thead className="bg-gray-100 border-b border-gray-300 sticky top-0 z-10">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">
                    Tipo Transporte
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">
                    Combustible
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">
                    Emisión (kg CO₂/km)
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">
                    Velocidad (km/h)
                  </th>
                  <th className="px-6 py-3 text-center text-sm font-semibold text-gray-700">
                    Acciones
                  </th>
                </tr>
              </thead>
              <tbody>
                {tiposFiltrados.map((tipo, index) => (
                  <tr
                    key={tipo.id}
                    className={`${
                      index % 2 === 0 ? 'bg-white' : 'bg-gray-50'
                    } border-b border-gray-200 hover:bg-blue-50 transition-colors`}
                  >
                    <td className="px-6 py-4 text-sm text-gray-900 font-medium">
                      {tipo.tipo_transporte}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-700">
                      {tipo.tipo_combustible}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-700 font-semibold text-green-600">
                      {tipo.emision_co2}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-700">
                      {tipo.velocidad_promedio}
                    </td>
                    <td className="px-6 py-4 text-center flex justify-center gap-2">
                      <button
                        onClick={() => handleEdit(tipo)}
                        className="text-blue-600 hover:text-blue-800 text-sm font-medium disabled:opacity-50"
                        title="Editar"
                        disabled={deletingId === tipo.id}
                      >
                        ✏️
                      </button>
                      <button
                        onClick={() => handleDelete(tipo.id, tipo.tipo_transporte)}
                        className="text-red-600 hover:text-red-800 text-sm font-medium disabled:opacity-50"
                        title="Eliminar"
                        disabled={deletingId === tipo.id}
                      >
                        {deletingId === tipo.id ? '⏳' : '🗑️'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="bg-gray-50 px-6 py-4 border-t border-gray-200 flex justify-between items-center flex-shrink-0">
        <p className="text-sm text-gray-600">
          Mostrando <span className="font-semibold">{tiposFiltrados.length}</span> de{' '}
          <span className="font-semibold">{tipos.length}</span> tipos
        </p>
        <button
          onClick={fetchTipos}
          className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded text-sm font-medium transition-colors"
        >
          🔄 Actualizar
        </button>
      </div>
    </div>
  );
}