import { useState, useEffect } from 'react';
import type { TransporteSostenible } from '../../services/transporteSostenibleService';
import transporteSostenibleService from '../../services/transporteSostenibleService';

interface Props {
  transporteToEdit?: TransporteSostenible | null;
  onSuccess: () => void;
  onCancel: () => void;
}

export default function FormTransporteSostenible({ 
  transporteToEdit, 
  onSuccess, 
  onCancel 
}: Props) {
  const [datos, setDatos] = useState({ nombre: '', puntos: '', emision_co2: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (transporteToEdit) {
      setDatos({
        nombre: transporteToEdit.nombre,
        puntos: transporteToEdit.puntos.toString(),
        emision_co2: transporteToEdit.emision_co2.toString(),
      });
    } else {
      setDatos({ nombre: '', puntos: '', emision_co2: '' });
    }
    setError(null);
  }, [transporteToEdit]);

  const cambio = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setDatos(prev => ({ ...prev, [name]: value }));
    setError(null);
  };

  const validar = (): boolean => {
    if (!datos.nombre.trim()) {
      setError('El nombre es requerido');
      return false;
    }
    if (!datos.puntos || isNaN(Number(datos.puntos)) || Number(datos.puntos) < 0) {
      setError('Los puntos deben ser un número válido y no negativo');
      return false;
    }
    if (!datos.emision_co2 || isNaN(Number(datos.emision_co2)) || Number(datos.emision_co2) < 0) {
      setError('La emisión debe ser un número válido y no negativo');
      return false;
    }
    return true;
  };

  const enviar = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validar()) return;

    setLoading(true);
    setError(null);

    try {
      if (transporteToEdit) {
        await transporteSostenibleService.actualizarTransporteSostenible(
          transporteToEdit.id,
          datos.nombre.trim(),
          parseFloat(datos.puntos),
          parseFloat(datos.emision_co2)
        );
      } else {
        await transporteSostenibleService.crearTransporteSostenible(
          datos.nombre.trim(),
          parseFloat(datos.puntos),
          parseFloat(datos.emision_co2)
        );
      }
      onSuccess();
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('Error desconocido');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-green-50 border-2 border-green-300 rounded-lg p-6 mb-6">
      <h3 className="text-lg font-bold text-green-700 mb-4">
        {transporteToEdit ? '✏️ Editar' : '➕ Nuevo'} Transporte Sostenible
      </h3>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          ❌ {error}
        </div>
      )}

      <form onSubmit={enviar} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Nombre</label>
            <input
              type="text"
              name="nombre"
              value={datos.nombre}
              onChange={cambio}
              placeholder="Ej: Bicicleta"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              disabled={loading}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Puntos</label>
            <input
              type="number"
              name="puntos"
              value={datos.puntos}
              onChange={cambio}
              placeholder="Ej: 10"
              step="0.1"
              min="0"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              disabled={loading}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Emisión (kg CO₂/km)</label>
            <input
              type="number"
              name="emision_co2"
              value={datos.emision_co2}
              onChange={cambio}
              placeholder="Ej: 0.05"
              step="0.01"
              min="0"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              disabled={loading}
            />
          </div>
        </div>

        <div className="flex gap-3 pt-4 justify-end">
          <button
            type="button"
            onClick={onCancel}
            className="bg-gray-600 hover:bg-gray-700 text-white px-6 py-2 rounded-lg font-medium"
            disabled={loading}
          >
            Cancelar
          </button>
          <button
            type="submit"
            className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg font-medium disabled:opacity-50"
            disabled={loading}
          >
            {loading ? '⏳ Guardando...' : transporteToEdit ? '💾 Actualizar' : '💾 Crear'}
          </button>
        </div>
      </form>
    </div>
  );
}