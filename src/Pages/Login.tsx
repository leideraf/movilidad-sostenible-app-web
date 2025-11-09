import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import logo from '../assets/icons/icono-logo.png';

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [correo, setCorreo] = useState('');
  const [contrasena, setContrasena] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      // Validar campos vacíos
      if (!correo.trim() || !contrasena.trim()) {
        setError('Por favor completa todos los campos');
        setIsLoading(false);
        return;
      }

      // Validar formato de email
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(correo)) {
        setError('Por favor ingresa un email válido');
        setIsLoading(false);
        return;
      }

      // Intentar login
      await login(correo, contrasena);

      // Si es exitoso, redirigir al dashboard
      navigate('/dashboard');
    } catch (err: unknown) {
      const errorMessage =
        err instanceof Error ? err.message : 'Error al iniciar sesión';
      setError(errorMessage);
      console.error('Login error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full h-screen bg-gradient-to-b from-green-50 to-green-100 flex items-center justify-center px-4">
      {/* Card de Login */}
      <div className="bg-white rounded-lg shadow-2xl p-8 md:p-12 max-w-md w-full">
        {/* Logo */}
        <div className="mb-8 flex justify-center">
          <img
            src={logo}
            alt="Movilidad Sostenible"
            className="w-16 h-16 object-contain"
          />
        </div>

        {/* Título */}
        <h1 className="text-3xl font-bold text-green-800 mb-2 text-center">
          Iniciar Sesión
        </h1>
        <p className="text-gray-600 text-center mb-8">
          Administrador de Movilidad Sostenible
        </p>

        {/* Mensaje de error */}
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6 animate-pulse">
            <p className="font-semibold">⚠️ Error</p>
            <p className="text-sm">{error}</p>
          </div>
        )}

        {/* Formulario */}
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Email (Correo) */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Correo Electrónico
            </label>
            <input
              type="email"
              value={correo}
              onChange={(e) => setCorreo(e.target.value)}
              placeholder="admin@movilidad.com"
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600 focus:border-transparent transition-all"
              disabled={isLoading}
              required
            />
          </div>

          {/* Contraseña */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Contraseña
            </label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={contrasena}
                onChange={(e) => setContrasena(e.target.value)}
                placeholder="••••••••"
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600 focus:border-transparent transition-all"
                disabled={isLoading}
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3 text-gray-500 hover:text-gray-700 transition-colors"
                disabled={isLoading}
              >
                {showPassword ? '👁️' : '👁️‍🗨️'}
              </button>
            </div>
          </div>

          {/* Botón de envío */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white font-bold py-2.5 px-4 rounded-lg transition-colors duration-200 mt-6 flex items-center justify-center gap-2"
          >
            {isLoading ? (
              <>
                <span className="animate-spin">⏳</span>
                Iniciando sesión...
              </>
            ) : (
              '🚀 Ingresar'
            )}
          </button>
        </form>

        {/* Separador */}
        <div className="mt-8 pt-6 border-t border-gray-200">
          {/* Información de ayuda */}
          <p className="text-xs text-gray-600 text-center mb-3">
            ¿Problemas para acceder?
          </p>
          <p className="text-xs text-gray-500 text-center">
            Contacta al administrador del sistema
          </p>
        </div>

        {/* Credenciales de demostración */}
        <div className="mt-5 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
          <p className="font-semibold text-yellow-900 mb-2">📝 Demo (desarrollo):</p>
          <div className="space-y-1 text-xs text-yellow-800">
            <p>
              <span className="font-medium">Email:</span> admin@movilidad.com
            </p>
            <p>
              <span className="font-medium">Contraseña:</span> admin123
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}