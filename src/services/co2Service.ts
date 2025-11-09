// services/co2Service.ts

const API_BASE_URL = 'http://localhost:8000/api/v1/admin/co2';

interface TipoTransporte {
  tipo_transporte: string;
  tipo_combustible: string;
  emision_kg_co2_km: number;
  velocidad_promedio: number;
}

interface TipoTransporteUpdate extends TipoTransporte {
  activo?: number;
}

/**
 * Obtener todos los tipos de transporte
 */
export const getTiposTransporte = async () => {
  try {
    const token = localStorage.getItem('token');
    if (!token) {
      throw new Error('Token no encontrado');
    }

    const response = await fetch(`${API_BASE_URL}/tipos-transporte?token=${token}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error('Error al obtener tipos de transporte');
    }

    return await response.json();
  } catch (error) {
    console.error('❌ Error en getTiposTransporte:', error);
    throw error;
  }
};

/**
 * Crear un nuevo tipo de transporte
 */
export const createTipoTransporte = async (data: TipoTransporte) => {
  try {
    const token = localStorage.getItem('token');
    if (!token) {
      throw new Error('Token no encontrado');
    }

    const response = await fetch(`${API_BASE_URL}/tipos-transporte?token=${token}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.detail || 'Error al crear tipo de transporte');
    }

    return await response.json();
  } catch (error) {
    console.error('❌ Error en createTipoTransporte:', error);
    throw error;
  }
};

/**
 * Actualizar un tipo de transporte
 */
export const updateTipoTransporte = async (tipoId: number, data: TipoTransporteUpdate) => {
  try {
    const token = localStorage.getItem('token');
    if (!token) {
      throw new Error('Token no encontrado');
    }

    const response = await fetch(`${API_BASE_URL}/tipos-transporte/${tipoId}?token=${token}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.detail || 'Error al actualizar tipo de transporte');
    }

    return await response.json();
  } catch (error) {
    console.error('❌ Error en updateTipoTransporte:', error);
    throw error;
  }
};

/**
 * Eliminar un tipo de transporte
 */
export const deleteTipoTransporte = async (tipoId: number) => {
  try {
    const token = localStorage.getItem('token');
    if (!token) {
      throw new Error('Token no encontrado');
    }

    const response = await fetch(`${API_BASE_URL}/tipos-transporte/${tipoId}?token=${token}`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.detail || 'Error al eliminar tipo de transporte');
    }

    return await response.json();
  } catch (error) {
    console.error('❌ Error en deleteTipoTransporte:', error);
    throw error;
  }
};