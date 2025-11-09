import { useState, useEffect } from 'react';
import formularioService from '../../services/formularioCo2';

interface PreguntaCO2 {
  id: number;
  pregunta: string;
  categoria: string;
  creado_en: string;
  actualizado_en: string;
}

interface TablaFormularioCO2Props {
  searchTerm?: string;
  onEdit?: (pregunta: PreguntaCO2) => void;
  refreshKey?: number;
}

export default function TablaFormularioCO2({
  searchTerm = '',
  onEdit,
  refreshKey = 0,
}: TablaFormularioCO2Props) {
  const [preguntas, setPreguntas] = useState<PreguntaCO2[]>([]);
  const [preguntasFiltradas, setPreguntasFiltradas] = useState<PreguntaCO2[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<number | null>(null);

  useEffect(() => {
    fetchPreguntas();
  }, [refreshKey]);

  useEffect(() => {
    if (searchTerm.trim() === '') {
      setPreguntasFiltradas(preguntas);
    } else {
      const filtered = preguntas.filter(
        (pregunta) =>
          pregunta.pregunta.toLowerCase().includes(searchTerm.toLowerCase()) ||
          pregunta.categoria.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setPreguntasFiltradas(filtered);
    }
  }, [searchTerm, preguntas]);

  const fetchPreguntas = async () => {
    try {
      setIsLoading(true);
      setError(null);

      const response = await formularioService.listarPreguntas();

      console.log('🔍 Respuesta del backend:', response);

      if (response && response.data && Array.isArray(response.data)) {
        const preguntasMap = (response.data as unknown[]).map((p: unknown) => {
          const pregunta = p as Record<string, unknown>;
          return {
            id: Number(pregunta.id),
            pregunta: String(pregunta.pregunta || ''),
            categoria: String(pregunta.categoria || ''),
            creado_en: pregunta.creado_en ? String(pregunta.creado_en) : '',
            actualizado_en: pregunta.actualizado_en ? String(pregunta.actualizado_en) : '',
          } as PreguntaCO2;
        });

        setPreguntas(preguntasMap);
        setPreguntasFiltradas(preguntasMap);
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Error desconocido';
      setError(errorMessage);
      console.error('Error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleEdit = (pregunta: PreguntaCO2) => {
    if (onEdit) {
      onEdit(pregunta);
    }
  };

  const handleDelete = async (preguntaId: number) => {
    if (!window.confirm('¿Estás seguro de que deseas eliminar esta pregunta?')) {
      return;
    }

    setDeletingId(preguntaId);

    try {
      const response = await formularioService.eliminarPregunta(preguntaId);
      console.log('✅ Pregunta eliminada:', response);
      fetchPreguntas();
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
        <h2 className="text-xl font-bold">Preguntas del Formulario CO₂</h2>
        <p className="text-sm text-green-100">
          Total: {preguntasFiltradas.length} de {preguntas.length} preguntas
        </p>
      </div>

      {/* Tabla con scroll */}
      <div className="flex-1 overflow-hidden flex flex-col">
        {preguntasFiltradas.length === 0 ? (
          <div className="flex-1 flex items-center justify-center">
            <p className="text-gray-500 text-center py-8">
              {preguntas.length === 0
                ? 'No hay preguntas registradas'
                : 'No se encontraron preguntas que coincidan con la búsqueda'}
            </p>
          </div>
        ) : (
          <div className="overflow-y-auto" style={{ maxHeight: '400px' }}>
            <table className="w-full">
              <thead className="bg-gray-100 border-b border-gray-300 sticky top-0 z-10">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">
                    Pregunta
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">
                    Categoría
                  </th>
                  <th className="px-6 py-3 text-center text-sm font-semibold text-gray-700">
                    Acciones
                  </th>
                </tr>
              </thead>
              <tbody>
                {preguntasFiltradas.map((pregunta, index) => (
                  <tr
                    key={pregunta.id}
                    className={`${
                      index % 2 === 0 ? 'bg-white' : 'bg-gray-50'
                    } border-b border-gray-200 hover:bg-blue-50 transition-colors`}
                  >
                    <td className="px-6 py-4 text-sm text-gray-900 font-medium">
                      {pregunta.pregunta}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-700">
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-800">
                        {pregunta.categoria}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-center flex justify-center gap-2">
                      <button
                        onClick={() => handleEdit(pregunta)}
                        className="text-blue-600 hover:text-blue-800 text-sm font-medium disabled:opacity-50"
                        title="Editar"
                        disabled={deletingId === pregunta.id}
                      >
                        ✏️
                      </button>
                      <button
                        onClick={() => handleDelete(pregunta.id)}
                        className="text-red-600 hover:text-red-800 text-sm font-medium disabled:opacity-50"
                        title="Eliminar"
                        disabled={deletingId === pregunta.id}
                      >
                        {deletingId === pregunta.id ? '⏳' : '🗑️'}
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
          Mostrando <span className="font-semibold">{preguntasFiltradas.length}</span> de{' '}
          <span className="font-semibold">{preguntas.length}</span> preguntas
        </p>
        <button
          onClick={fetchPreguntas}
          className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded text-sm font-medium transition-colors"
        >
          🔄 Actualizar
        </button>
      </div>
    </div>
  );
}