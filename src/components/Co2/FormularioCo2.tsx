import { useState, useEffect } from 'react';
import formularioService from '../../services/formularioCo2';

interface PreguntaCO2 {
  id: number;
  pregunta: string;
  categoria: string;
  creado_en: string;
  actualizado_en: string;
}

interface FormFormularioCO2Props {
  preguntaToEdit?: PreguntaCO2 | null;
  onSuccess: () => void;
  onCancel: () => void;
}

export default function FormFormularioCO2({
  preguntaToEdit,
  onSuccess,
  onCancel,
}: FormFormularioCO2Props) {
  const [formData, setFormData] = useState({
    pregunta: '',
    categoria: '',
  });

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (preguntaToEdit) {
      setFormData({
        pregunta: preguntaToEdit.pregunta,
        categoria: preguntaToEdit.categoria,
      });
    } else {
      setFormData({
        pregunta: '',
        categoria: '',
      });
    }
    setError(null);
  }, [preguntaToEdit]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    setError(null);
  };

  const validateForm = () => {
    if (!formData.pregunta.trim()) {
      setError('La pregunta es requerida');
      return false;
    }
    if (!formData.categoria.trim()) {
      setError('La categoría es requerida');
      return false;
    }
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsLoading(true);
    setError(null);

    try {
      const data = {
        pregunta: formData.pregunta.trim(),
        categoria: formData.categoria.trim(),
      };

      if (preguntaToEdit) {
        const response = await formularioService.actualizarPregunta(
          preguntaToEdit.id,
          data.pregunta,
          data.categoria
        );
        console.log('✅ Pregunta actualizada:', response);
      } else {
        const response = await formularioService.crearPregunta(
          data.pregunta,
          data.categoria
        );
        console.log('✅ Pregunta creada:', response);
      }

      onSuccess();
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Error desconocido';
      setError(errorMessage);
      console.error('Error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const categorias = [
    'movilidad',
    'sostenibilidad',
    'general',
  ];

  return (
    <div className="bg-green-50 border-2 border-green-300 rounded-lg p-6 mb-6">
      <h3 className="text-lg font-bold text-green-700 mb-4">
        {preguntaToEdit ? '✏️ Editar Pregunta' : '➕ Nueva Pregunta'}
      </h3>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          ❌ {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Pregunta */}
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Pregunta
            </label>
            <input
              type="text"
              name="pregunta"
              value={formData.pregunta}
              onChange={handleChange}
              placeholder="Ej: ¿Cuál es tu medio de transporte principal?"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              disabled={isLoading}
            />
          </div>

          {/* Categoría */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Categoría
            </label>
            <select
              name="categoria"
              value={formData.categoria}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              disabled={isLoading}
            >
              <option value="">Seleccionar</option>
              {categorias.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Botones */}
        <div className="flex gap-3 pt-4 justify-end">
          <button
            type="button"
            onClick={onCancel}
            className="bg-gray-600 hover:bg-gray-700 text-white px-6 py-2 rounded-lg font-medium transition-colors"
            disabled={isLoading}
          >
            Cancelar
          </button>
          <button
            type="submit"
            className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg font-medium transition-colors disabled:opacity-50"
            disabled={isLoading}
          >
            {isLoading
              ? '⏳ Guardando...'
              : preguntaToEdit
              ? '💾 Actualizar'
              : '💾 Crear'}
          </button>
        </div>
      </form>
    </div>
  );
}