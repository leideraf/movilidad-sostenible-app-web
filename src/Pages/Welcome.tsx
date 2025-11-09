import { useNavigate } from 'react-router-dom';
import logo from '../assets/icons/icono-logo.png';

export default function Welcome() {
  const navigate = useNavigate();

  return (
    <div className="w-full h-screen bg-gradient-to-b from-green-50 to-green-100 flex flex-col items-center justify-center px-4">
      {/* Container principal */}
      <div className="bg-white rounded-lg shadow-lg p-8 md:p-12 max-w-md w-full text-center">
        {/* Logo */}
        <div className="mb-6 flex justify-center">
          <img
            src={logo}
            alt="Movilidad Sostenible"
            className="w-24 h-24 object-contain"
          />
        </div>

        {/* Títulos */}
        <h1 className="text-3xl md:text-4xl font-bold text-green-800 mb-2">
          Bienvenido
        </h1>

        <h2 className="text-lg md:text-xl font-semibold text-green-700 mb-4">
          Sistema de Gestión de
        </h2>

        <p className="text-xl md:text-2xl font-bold text-green-900 mb-8">
          Movilidad Sostenible
        </p>

        {/* Descripción */}
        <p className="text-gray-600 text-sm md:text-base mb-8 leading-relaxed">
          Plataforma administrativa para gestionar rutas, usuarios, emisiones de CO₂
          y puntos de recompensa en un sistema de movilidad sostenible.
        </p>

        {/* Botón Ingresar */}
        <button
          onClick={() => navigate('/login')}
          className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-lg transition-colors duration-200 mb-4"
        >
          Ingresar
        </button>

        {/* Información adicional */}
        <div className="mt-8 pt-6 border-t border-gray-200">
          <p className="text-xs text-gray-500 mb-3">
            Acceso solo para administradores autorizados
          </p>
          <div className="flex justify-center gap-4 text-xs text-gray-600">
            <span>✓ Seguro</span>
            <span>✓ Confiable</span>
            <span>✓ Eficiente</span>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-8 text-center text-gray-600 text-sm">
        <p>© 2025 Movilidad Sostenible. Todos los derechos reservados.</p>
      </div>
    </div>
  );
}