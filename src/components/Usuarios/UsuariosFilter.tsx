import { useState } from 'react';

interface UsuariosFilterProps {
  onSearch: (searchTerm: string) => void;
}

export default function UsuariosFilter({ onSearch }: UsuariosFilterProps) {
  const [searchTerm, setSearchTerm] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchTerm(value);
    onSearch(value);
  };

  const handleClear = () => {
    setSearchTerm('');
    onSearch('');
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-6">
      <div className="flex flex-col gap-4">
        {/* Título */}
        <div>
          <h3 className="text-lg font-semibold text-gray-900">Buscar Usuarios</h3>
          <p className="text-sm text-gray-600 mt-1">Filtra por nombre de usuario</p>
        </div>

        {/* Input de búsqueda */}
        <div className="flex gap-3">
          <div className="flex-1 relative">
            <input
              type="text"
              placeholder="Ingresa el nombre del usuario..."
              value={searchTerm}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
            />
            {searchTerm && (
              <button
                onClick={handleClear}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                title="Limpiar búsqueda"
              >
                ✕
              </button>
            )}
          </div>

          {/* Botón de búsqueda */}
          <button
            onClick={() => onSearch(searchTerm)}
            className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-medium transition-colors flex items-center gap-2"
          >
            🔍 Buscar
          </button>
        </div>

        {/* Información de búsqueda activa */}
        {searchTerm && (
          <div className="bg-blue-50 border border-blue-200 rounded-lg px-4 py-3 flex items-center justify-between">
            <p className="text-sm text-blue-800">
              Mostrando resultados para: <span className="font-semibold">"{searchTerm}"</span>
            </p>
            <button
              onClick={handleClear}
              className="text-sm text-blue-600 hover:text-blue-800 font-medium"
            >
              Limpiar filtro
            </button>
          </div>
        )}
      </div>
    </div>
  );
}