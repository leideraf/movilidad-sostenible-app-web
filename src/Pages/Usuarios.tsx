import { useState } from 'react';
import TablaUsuarios from '../components/Usuarios/TablaUsuarios';
import UsuariosFilter from '../components/Usuarios/UsuariosFilter';

export default function Usuarios() {
  const [searchTerm, setSearchTerm] = useState('');

  const handleSearch = (term: string) => {
    setSearchTerm(term);
  };

  return (
    <div className="space-y-6">
      {/* Título */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Gestión de Usuarios</h1>
        <p className="text-gray-600 mt-2">
          Visualiza y administra todos los usuarios registrados en la aplicación
        </p>
      </div>

      {/* Filtro de Búsqueda */}
      <UsuariosFilter onSearch={handleSearch} />

      {/* Tabla de Usuarios */}
      <TablaUsuarios searchTerm={searchTerm} />
    </div>
  );
}