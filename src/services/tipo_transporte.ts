import apiService from './Api';

interface TipoTransporte {
  id: number;
  tipo_transporte: string;
  tipo_combustible: string;
  emision_co2: number;
  velocidad_promedio: number;
  creado_en: string;
  actualizado_en: string;
}

interface ListResponse<T> {
  success: boolean;
  total: number;
  data: T[];
}

interface DetailResponse<T> {
  success: boolean;
  data: T;
}

interface MessageResponse {
  success: boolean;
  message: string;
  data?: Record<string, unknown>;
}

interface CreateTipoTransporte {
  tipo_transporte: string;
  tipo_combustible: string;
  emision_co2: number;
  velocidad_promedio: number;
}

/**
 * Servicio de Tipos de Transporte
 * Maneja todas las operaciones de tipos de transporte
 */
class TipoTransporteService {
  /**
   * Crear un nuevo tipo de transporte
   */
  async crearTipoTransporte(
    data: CreateTipoTransporte
  ): Promise<MessageResponse> {
    try {
      const response = await apiService.post<MessageResponse>(
        '/tipo-transporte/crear',
        data
      );

      return response as unknown as MessageResponse;
    } catch (error) {
      console.error('Error al crear tipo de transporte:', error);
      throw error;
    }
  }

  /**
   * Listar todos los tipos de transporte
   */
  async listarTiposTransporte(): Promise<ListResponse<TipoTransporte>> {
    try {
      const response = await apiService.get<ListResponse<TipoTransporte>>(
        '/tipo-transporte/listar'
      );

      return response as unknown as ListResponse<TipoTransporte>;
    } catch (error) {
      console.error('Error al listar tipos de transporte:', error);
      throw error;
    }
  }

  /**
   * Obtener un tipo de transporte específico
   */
  async obtenerTipoTransporte(
    tipoId: number
  ): Promise<DetailResponse<TipoTransporte>> {
    try {
      const response = await apiService.get<DetailResponse<TipoTransporte>>(
        `/tipo-transporte/${tipoId}`
      );

      return response as unknown as DetailResponse<TipoTransporte>;
    } catch (error) {
      console.error('Error al obtener tipo de transporte:', error);
      throw error;
    }
  }

  /**
   * Actualizar un tipo de transporte
   */
  async actualizarTipoTransporte(
    tipoId: number,
    data: Partial<CreateTipoTransporte>
  ): Promise<MessageResponse> {
    try {
      const response = await apiService.put<MessageResponse>(
        `/tipo-transporte/${tipoId}`,
        data
      );

      return response as unknown as MessageResponse;
    } catch (error) {
      console.error('Error al actualizar tipo de transporte:', error);
      throw error;
    }
  }

  /**
   * Eliminar un tipo de transporte
   */
  async eliminarTipoTransporte(tipoId: number): Promise<MessageResponse> {
    try {
      const response = await apiService.delete<MessageResponse>(
        `/tipo-transporte/${tipoId}`
      );

      return response as unknown as MessageResponse;
    } catch (error) {
      console.error('Error al eliminar tipo de transporte:', error);
      throw error;
    }
  }
}

export default new TipoTransporteService();