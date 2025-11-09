import { useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import {
  AuthContext,
  type AuthContextType,
  type User,
} from './AuthContext';
import apiService from '../services/Api';

interface AuthProviderProps {
  children: ReactNode;
}

interface UsuarioData {
  id: number;
  nombre: string;
  correo: string;
  rol: string;
  estado: string;
}

interface AuthResponse {
  user: UsuarioData;
  access_token: string;
  token_type: string;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Verificar si hay un usuario autenticado al cargar la aplicación
  useEffect(() => {
    const checkAuth = (): void => {
      try {
        const token = localStorage.getItem('token');
        const userData = localStorage.getItem('user');

        if (token && userData) {
          try {
            const parsedUser: User = JSON.parse(userData);
            setUser(parsedUser);
          } catch (parseError) {
            console.error('Error parsing user data:', parseError);
            localStorage.removeItem('token');
            localStorage.removeItem('user');
          }
        }
      } catch (error) {
        console.error('Error checking auth:', error);
        localStorage.removeItem('token');
        localStorage.removeItem('user');
      } finally {
        setIsLoading(false);
      }
    };

    checkAuth();
  }, []);

  /**
   * Función para iniciar sesión
   */
  const login = async (correo: string, contrasena: string): Promise<void> => {
    setIsLoading(true);
    try {
      console.log('🔐 Intentando login con:', { correo });

      // Hacer petición al backend
      const response = await apiService.post<AuthResponse>(
        '/admin/login',
        {
          correo,
          contrasena,
        }
      );

      console.log('📨 Respuesta del backend:', response);

      // Extraer los datos de la respuesta
      // La estructura es: { user: {...}, access_token: "...", token_type: "bearer" }
      const authData = response as unknown as AuthResponse;

      if (!authData.user) {
        console.error('❌ No hay usuario en la respuesta');
        throw new Error('No se recibieron datos del usuario');
      }

      if (!authData.access_token) {
        console.error('❌ No hay access_token en la respuesta');
        throw new Error('No se recibió token de acceso');
      }

      console.log('✅ Login exitoso');

      // Guardar token en localStorage
      localStorage.setItem('token', authData.access_token);

      // Crear objeto de usuario
      const userData: User = {
        id: String(authData.user.id),
        email: authData.user.correo,
        nombre: authData.user.nombre,
        rol: authData.user.rol,
      };

      // Guardar usuario en localStorage
      localStorage.setItem('user', JSON.stringify(userData));

      // Actualizar estado
      setUser(userData);

      console.log('👤 Usuario autenticado:', userData);
    } catch (error) {
      console.error('❌ Error en login:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Función para cerrar sesión
   */
  const logout = async (): Promise<void> => {
    try {
      await apiService.post('/admin/logout');
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      setUser(null);
    }
  };

  const value: AuthContextType = {
    user,
    isAuthenticated: !!user,
    isLoading,
    login,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
  );
}