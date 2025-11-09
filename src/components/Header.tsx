import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

interface HeaderProps {
  activeMenu: string;
  userName?: string;
  isSidebarExpanded: boolean;
}

export default function Header({ 
  activeMenu, 
  userName = 'Usuario',
  isSidebarExpanded 
}: HeaderProps) {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const navigate = useNavigate();
  const { logout } = useAuth();

  const getTitleByMenu = (menuId: string) => {
    const titles: Record<string, string> = {
      home: 'Home',
      dashboard: 'Dashboard',
      usuarios: 'Usuarios',
      co2: 'CO₂',
      rutas: 'Rutas',
      puntos: 'Puntos',
    };
    return titles[menuId] || 'Bienvenido';
  };

  const firstLetter = userName.charAt(0).toUpperCase();

  const handleLogout = async () => {
    try {
      await logout();
      setIsDropdownOpen(false);
      navigate('/');
    } catch (error) {
      console.error('Error al cerrar sesión:', error);
    }
  };

  const handleSettings = () => {
    console.log('Ir a configuración');
    setIsDropdownOpen(false);
  };

  return (
    <header 
      className={`bg-green-100 h-16 flex items-center justify-between px-8 fixed top-0 z-10 shadow-sm transition-all duration-300 ${
        isSidebarExpanded ? 'right-0 left-64' : 'right-0 left-20'
      }`}
    >
      <h1 className="text-2xl font-bold text-green-800">
        {getTitleByMenu(activeMenu)}
      </h1>

      <div className="flex items-center gap-3 relative">
        <span className="text-gray-700 font-medium">{userName}</span>
        
        <button
          onClick={() => setIsDropdownOpen(!isDropdownOpen)}
          className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center text-white font-bold hover:bg-green-700 transition-colors shadow-md"
        >
          {firstLetter}
        </button>

        {isDropdownOpen && (
          <div className="absolute top-14 right-0 bg-white rounded-lg shadow-lg border border-gray-200 w-48 py-2 z-20">
            <button
              onClick={handleSettings}
              className="w-full text-left px-4 py-2 hover:bg-gray-100 text-gray-700 flex items-center gap-2 transition-colors text-sm"
            >
              ⚙️ Configuración del perfil
            </button>

            <div className="border-t border-gray-200 my-2"></div>

            <button
              onClick={handleLogout}
              className="w-full text-left px-4 py-2 hover:bg-red-100 text-red-600 flex items-center gap-2 transition-colors text-sm"
            >
              🚪 Cerrar sesión
            </button>
          </div>
        )}
      </div>
    </header>
  );
}