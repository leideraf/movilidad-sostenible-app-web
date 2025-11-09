import { useState, useEffect } from 'react';
import type { TransporteSostenible } from '../../services/transporteSostenibleService';
import transporteSostenibleService from '../../services/transporteSostenibleService';

interface Props {
  searchTerm?: string;
  onEdit?: (transporte: TransporteSostenible) => void;
  refreshKey?: number;
}

export default function TablaTransporteSostenible({ 
  searchTerm = '', 
  onEdit, 
  refreshKey = 0 
}: Props) {
  const [transportes, setTransportes] = useState<TransporteSostenible[]>([]);
  const [filtrados, setFiltrados] = useState<TransporteSostenible[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<number | null>(null);

  useEffect(() => {
    cargarTransportes();
  }, [refreshKey]);

  useEffect(() => {
    if (searchTerm.trim() === '') {
      setFiltrados(transportes);
    } else {
      setFiltrados(
        transportes.filter(t =>
          t.nombre.toLowerCase().includes(searchTerm.toLowerCase())
        )
      );
    }
  }, [searchTerm, transportes]);

  const cargarTransportes = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await transporteSostenibleService.listarTransportesSostenibles();
      setTransportes(res.data || []);
      setFiltrados(res.data || []);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('Error al cargar');
      }
    } finally {
      setLoading(false);
    }
  };

  const editar = (t: TransporteSostenible) => {
    if (onEdit) onEdit(t);
  };

  const eliminar = async (id: number, nombre: string) => {
    if (!window.confirm(`¿Eliminar "${nombre}"?`)) return;
    
    setDeletingId(id);
    try {
      await transporteSostenibleService.eliminarTransporteSostenible(id);
      cargarTransportes();
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('Error al eliminar');
      }
    } finally {
      setDeletingId(null);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-96">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden flex flex-col h-full">
      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3">
          ❌ {error}
        </div>
      )}

      <div className="bg-green-600 text-white px-6 py-4">
        <h2 className="text-xl font-bold">Transportes Sostenibles</h2>
        <p className="text-sm text-green-100">Total: {filtrados.length} de {transportes.length}</p>
      </div>

      <div className="flex-1 overflow-hidden">
        {filtrados.length === 0 ? (
          <div className="flex items-center justify-center h-96">
            <p className="text-gray-500">
              {transportes.length === 0
                ? 'No hay transportes registrados'
                : 'No se encontraron resultados'}
            </p>
          </div>
        ) : (
          <div className="overflow-y-auto" style={{ maxHeight: '400px' }}>
            <table className="w-full">
              <thead className="bg-gray-100 sticky top-0">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-semibold">Nombre</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold">Puntos</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold">Emisión (kg CO₂/km)</th>
                  <th className="px-6 py-3 text-center text-sm font-semibold">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {filtrados.map((t, i) => (
                  <tr key={t.id} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="px-6 py-4 text-sm font-medium">{t.nombre}</td>
                    <td className="px-6 py-4 text-sm text-blue-600 font-semibold">{t.puntos}</td>
                    <td className="px-6 py-4 text-sm text-green-600 font-semibold">{t.emision_co2}</td>
                    <td className="px-6 py-4 text-center flex justify-center gap-2">
                      <button
                        onClick={() => editar(t)}
                        disabled={deletingId === t.id}
                        className="text-blue-600 hover:text-blue-800 disabled:opacity-50"
                      >
                        ✏️
                      </button>
                      <button
                        onClick={() => eliminar(t.id, t.nombre)}
                        disabled={deletingId === t.id}
                        className="text-red-600 hover:text-red-800 disabled:opacity-50"
                      >
                        {deletingId === t.id ? '⏳' : '🗑️'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <div className="bg-gray-50 px-6 py-4 border-t flex justify-between items-center">
        <p className="text-sm text-gray-600">
          {filtrados.length} de {transportes.length} transportes
        </p>
        <button
          onClick={cargarTransportes}
          className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded text-sm"
        >
          🔄 Actualizar
        </button>
      </div>
    </div>
  );
}