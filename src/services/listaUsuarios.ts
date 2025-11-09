import apiService from './Api';

interface UsuarioData {
  id: number;
  nombre: string;
  correo: string;
  rol: string;
  estado: string;
  creado_en?: string;
  actualizado_en?: string;
}

interface AuthResponse {
  user: UsuarioData;
  access_token: string;
  token_type: string;
}

interface UsuarioListResponse {
  success: boolean;
  total: number;
  data: UsuarioData[];
}

interface UsuarioDetailResponse {
  success: boolean;
  data: UsuarioData;
}

interface MessageResponse {
  success: boolean;
  message: string;
  data?: Record<string, unknown>;
}

/**
 * Servicio de Administración
 * Maneja todas las operaciones de admin
 */
class AdminService {
  /**
   * Iniciar sesión como administrador
   */
  async login(correo: string, contrasena: string): Promise<AuthResponse> {
    try {
      const response = await apiService.post<AuthResponse>('/admin/login', {
        correo,
        contrasena,
      });
      
      if (!response) {
        throw new Error('No se recibió respuesta del servidor');
      }

      return response as unknown as AuthResponse;
    } catch (error) {
      console.error('Error en login:', error);
      throw error;
    }
  }

  /**
   * Obtener información del administrador autenticado
   */
  async getMe(): Promise<UsuarioDetailResponse> {
    try {
      const response = await apiService.get<UsuarioDetailResponse>(
        '/admin/me'
      );

      return response as unknown as UsuarioDetailResponse;
    } catch (error) {
      console.error('Error al obtener perfil:', error);
      throw error;
    }
  }

  /**
   * Listar todos los colaboradores
   */
  async listarUsuarios(): Promise<UsuarioListResponse> {
    try {
      const response = await apiService.get<UsuarioListResponse>(
        '/admin/usuarios/listar'
      );

      return response as unknown as UsuarioListResponse;
    } catch (error) {
      console.error('Error al listar usuarios:', error);
      throw error;
    }
  }

  /**
   * Obtener información de un usuario específico
   */
  async obtenerUsuario(usuarioId: number): Promise<UsuarioDetailResponse> {
    try {
      const response = await apiService.get<UsuarioDetailResponse>(
        `/admin/usuarios/${usuarioId}`
      );

      return response as unknown as UsuarioDetailResponse;
    } catch (error) {
      console.error('Error al obtener usuario:', error);
      throw error;
    }
  }

  /**
   * Inactivar un usuario
   */
  async inactivarUsuario(usuarioId: number): Promise<MessageResponse> {
    try {
      const response = await apiService.put<MessageResponse>(
        `/admin/usuarios/inactivar/${usuarioId}`
      );

      return response as unknown as MessageResponse;
    } catch (error) {
      console.error('Error al inactivar usuario:', error);
      throw error;
    }
  }

  /**
   * Activar un usuario
   */
  async activarUsuario(usuarioId: number): Promise<MessageResponse> {
    try {
      const response = await apiService.put<MessageResponse>(
        `/admin/usuarios/activar/${usuarioId}`
      );

      return response as unknown as MessageResponse;
    } catch (error) {
      console.error('Error al activar usuario:', error);
      throw error;
    }
  }

  /**
   * Logout
   */
  async logout(): Promise<void> {
    try {
      await apiService.post('/admin/logout');
    } catch (error) {
      console.error('Error al cerrar sesión:', error);
      throw error;
    }
  }
}

export default new AdminService();