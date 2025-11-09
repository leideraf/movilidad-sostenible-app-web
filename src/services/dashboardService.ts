// services/dashboardService.ts

const API_BASE_URL = 'http://localhost:8000/api/v1';

/**
 * Obtener mis cálculos totales
 */
export const getCalculosTotales = async () => {
  try {
    const token = localStorage.getItem('token');
    if (!token) {
      throw new Error('Token no encontrado');
    }

    const response = await fetch(`${API_BASE_URL}/emision-co2/mi-emision?token=${token}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error('Error al obtener cálculos');
    }

    return await response.json();
  } catch (error) {
    console.error('❌ Error en getCalculosTotales:', error);
    throw error;
  }
};

/**
 * Obtener datos de rutas del usuario (para gráfico)
 */
export const getRutasUsuario = async () => {
  try {
    const token = localStorage.getItem('token');
    if (!token) {
      throw new Error('Token no encontrado');
    }

    const response = await fetch(`${API_BASE_URL}/rutas/mis-rutas?token=${token}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error('Error al obtener rutas');
    }

    return await response.json();
  } catch (error) {
    console.error('❌ Error en getRutasUsuario:', error);
    throw error;
  }
};