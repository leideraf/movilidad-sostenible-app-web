import apiService from './Api';

interface Pregunta {
  id: number;
  pregunta: string;
  categoria: string;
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

/**
 * Servicio de Formulario
 * Maneja las preguntas del cuestionario
 */
class FormularioService {
  /**
   * Crear una nueva pregunta
   */
  async crearPregunta(
    pregunta: string,
    categoria: string = 'general'
  ): Promise<MessageResponse> {
    try {
      const response = await apiService.post<MessageResponse>(
        '/formulario/crear',
        {
          pregunta,
          categoria,
        }
      );

      return response as unknown as MessageResponse;
    } catch (error) {
      console.error('Error al crear pregunta:', error);
      throw error;
    }
  }

  /**
   * Listar todas las preguntas
   */
  async listarPreguntas(): Promise<ListResponse<Pregunta>> {
    try {
      const response = await apiService.get<ListResponse<Pregunta>>(
        '/formulario/listar'
      );

      return response as unknown as ListResponse<Pregunta>;
    } catch (error) {
      console.error('Error al listar preguntas:', error);
      throw error;
    }
  }

  /**
   * Obtener una pregunta específica
   */
  async obtenerPregunta(preguntaId: number): Promise<DetailResponse<Pregunta>> {
    try {
      const response = await apiService.get<DetailResponse<Pregunta>>(
        `/formulario/${preguntaId}`
      );

      return response as unknown as DetailResponse<Pregunta>;
    } catch (error) {
      console.error('Error al obtener pregunta:', error);
      throw error;
    }
  }

  /**
   * Actualizar una pregunta
   */
  async actualizarPregunta(
    preguntaId: number,
    pregunta?: string,
    categoria?: string
  ): Promise<MessageResponse> {
    try {
      const response = await apiService.put<MessageResponse>(
        `/formulario/${preguntaId}`,
        {
          pregunta,
          categoria,
        }
      );

      return response as unknown as MessageResponse;
    } catch (error) {
      console.error('Error al actualizar pregunta:', error);
      throw error;
    }
  }

  /**
   * Eliminar una pregunta
   */
  async eliminarPregunta(preguntaId: number): Promise<MessageResponse> {
    try {
      const response = await apiService.delete<MessageResponse>(
        `/formulario/${preguntaId}`
      );

      return response as unknown as MessageResponse;
    } catch (error) {
      console.error('Error al eliminar pregunta:', error);
      throw error;
    }
  }
}

export default new FormularioService();