import { useState, useEffect } from 'react';
import tipoTransporteService from '../../services/tipo_transporte';

interface TipoTransporte {
  id: number;
  tipo_transporte: string;
  tipo_combustible: string;
  emision_co2: number;
  velocidad_promedio: number;
}

interface FormCO2Props {
  tipoToEdit?: TipoTransporte | null;
  onSuccess: () => void;
  onCancel: () => void;
}

export default function FormCO2({ tipoToEdit, onSuccess, onCancel }: FormCO2Props) {
  const [formData, setFormData] = useState({
    tipo_transporte: '',
    tipo_combustible: '',
    emision_co2: '',
    velocidad_promedio: '',
  });

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Pre-llenar formulario si es edición
  useEffect(() => {
    if (tipoToEdit) {
      setFormData({
        tipo_transporte: tipoToEdit.tipo_transporte,
        tipo_combustible: tipoToEdit.tipo_combustible,
        emision_co2: tipoToEdit.emision_co2.toString(),
        velocidad_promedio: tipoToEdit.velocidad_promedio.toString(),
      });
    } else {
      setFormData({
        tipo_transporte: '',
        tipo_combustible: '',
        emision_co2: '',
        velocidad_promedio: '',
      });
    }
    setError(null);
  }, [tipoToEdit]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    setError(null);
  };

  const validateForm = () => {
    if (!formData.tipo_transporte.trim()) {
      setError('El tipo de transporte es requerido');
      return false;
    }
    if (!formData.tipo_combustible.trim()) {
      setError('El tipo de combustible es requerido');
      return false;
    }
    if (!formData.emision_co2) {
      setError('La emisión de CO₂ es requerida');
      return false;
    }
    if (isNaN(Number(formData.emision_co2))) {
      setError('La emisión debe ser un número válido');
      return false;
    }
    if (!formData.velocidad_promedio) {
      setError('La velocidad es requerida');
      return false;
    }
    if (isNaN(Number(formData.velocidad_promedio))) {
      setError('La velocidad debe ser un número válido');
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
        tipo_transporte: formData.tipo_transporte.trim(),
        tipo_combustible: formData.tipo_combustible.trim(),
        emision_co2: parseFloat(formData.emision_co2),
        velocidad_promedio: parseFloat(formData.velocidad_promedio),
      };

      if (tipoToEdit) {
        const response = await tipoTransporteService.actualizarTipoTransporte(
          tipoToEdit.id,
          data
        );
        console.log('✅ Tipo de transporte actualizado:', response);
      } else {
        const response = await tipoTransporteService.crearTipoTransporte(data);
        console.log('✅ Tipo de transporte creado:', response);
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

  return (
    <div className="bg-green-50 border-2 border-green-300 rounded-lg p-6 mb-6">
      <h3 className="text-lg font-bold text-green-700 mb-4">
        {tipoToEdit ? '✏️ Editar Tipo de Transporte' : '➕ Nuevo Tipo de Transporte'}
      </h3>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          ❌ {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Tipo de Transporte */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Tipo de Transporte
            </label>
            <input
              type="text"
              name="tipo_transporte"
              value={formData.tipo_transporte}
              onChange={handleChange}
              placeholder="Ej: Carro particular"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              disabled={isLoading}
            />
          </div>

          {/* Tipo de Combustible */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Tipo de Combustible
            </label>
            <select
              name="tipo_combustible"
              value={formData.tipo_combustible}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              disabled={isLoading}
            >
              <option value="">Seleccionar</option>
              <option value="GASOLINA">gasolina</option>
              <option value="DIESEL">diesel</option>
              <option value="HÍBRIDO">híbrido</option>
              <option value="ELÉCTRICO">eléctrico</option>
              <option value="N/A">N/A</option>
            </select>
          </div>

          {/* Emisión CO2 */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Emisión (kg CO₂/km)
            </label>
            <input
              type="number"
              name="emision_co2"
              value={formData.emision_co2}
              onChange={handleChange}
              placeholder="Ej: 0.25"
              step="0.01"
              min="0"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              disabled={isLoading}
            />
          </div>

          {/* Velocidad Promedio */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Velocidad Promedio (km/h)
            </label>
            <input
              type="number"
              name="velocidad_promedio"
              value={formData.velocidad_promedio}
              onChange={handleChange}
              placeholder="Ej: 60"
              step="1"
              min="0"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              disabled={isLoading}
            />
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
            {isLoading ? '⏳ Guardando...' : tipoToEdit ? '💾 Actualizar' : '💾 Crear'}
          </button>
        </div>
      </form>
    </div>
  );
}