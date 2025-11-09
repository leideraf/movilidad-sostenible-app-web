import { useState, useEffect } from 'react';
import adminService from '../../services/listaUsuarios';

interface Usuario {
  id: number;
  nombre: string;
  correo: string;
  rol: string;
  estado: string;
  creado_en?: string;
  actualizado_en?: string;
}

interface TablaUsuariosProps {
  searchTerm?: string;
}

export default function TablaUsuarios({ searchTerm = '' }: TablaUsuariosProps) {
  const [usuarios, setUsuarios] = useState<Usuario[]>([]);
  const [usuariosFiltrados, setUsuariosFiltrados] = useState<Usuario[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [loadingActions, setLoadingActions] = useState<Set<number>>(new Set());
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  useEffect(() => {
    fetchUsuarios();
  }, []);

  // Filtrar usuarios cuando cambia el searchTerm
  useEffect(() => {
    if (searchTerm.trim() === '') {
      setUsuariosFiltrados(usuarios);
    } else {
      const filtered = usuarios.filter(
        (usuario) =>
          usuario.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
          usuario.correo.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setUsuariosFiltrados(filtered);
    }
  }, [searchTerm, usuarios]);

  const fetchUsuarios = async () => {
    try {
      setIsLoading(true);
      setError(null);

      const response = await adminService.listarUsuarios();

      console.log('🔍 Respuesta del backend:', response);

      if (response && response.data && Array.isArray(response.data)) {
        // Mapear correctamente los datos
        const usuariosMap = (response.data as unknown[]).map((u: unknown) => {
          const usuario = u as Record<string, unknown>;
          return {
            id: Number(usuario.id),
            nombre: String(usuario.nombre || ''),
            correo: String(usuario.correo || ''),
            rol: String(usuario.rol || 'COLABORADOR'),
            estado: String(usuario.estado || 'ACTIVO'),
            creado_en: usuario.creado_en ? String(usuario.creado_en) : undefined,
            actualizado_en: usuario.actualizado_en ? String(usuario.actualizado_en) : undefined,
          } as Usuario;
        });

        console.log('✅ Usuarios mapeados:', usuariosMap);

        setUsuarios(usuariosMap);
        setUsuariosFiltrados(usuariosMap);
      }
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : 'Error desconocido';
      setError(errorMessage);
      console.error('❌ Error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleActivarUsuario = async (usuarioId: number) => {
    try {
      setLoadingActions((prev) => new Set(prev).add(usuarioId));

      const response = await adminService.activarUsuario(usuarioId);

      if (response.success) {
        setUsuarios((prev) =>
          prev.map((u) =>
            u.id === usuarioId ? { ...u, estado: 'ACTIVO' } : u
          )
        );

        setSuccessMessage(response.message);
        setTimeout(() => setSuccessMessage(null), 3000);
      }
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : 'Error al activar usuario';
      setError(errorMessage);
      console.error('Error:', err);
    } finally {
      setLoadingActions((prev) => {
        const newSet = new Set(prev);
        newSet.delete(usuarioId);
        return newSet;
      });
    }
  };

  const handleInactivarUsuario = async (usuarioId: number) => {
    try {
      setLoadingActions((prev) => new Set(prev).add(usuarioId));

      const response = await adminService.inactivarUsuario(usuarioId);

      if (response.success) {
        setUsuarios((prev) =>
          prev.map((u) =>
            u.id === usuarioId ? { ...u, estado: 'INACTIVO' } : u
          )
        );

        setSuccessMessage(response.message);
        setTimeout(() => setSuccessMessage(null), 3000);
      }
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : 'Error al inactivar usuario';
      setError(errorMessage);
      console.error('Error:', err);
    } finally {
      setLoadingActions((prev) => {
        const newSet = new Set(prev);
        newSet.delete(usuarioId);
        return newSet;
      });
    }
  };

  const formatDate = (dateString?: string) => {
    if (!dateString) return 'N/A';
    try {
      return new Date(dateString).toLocaleDateString('es-ES');
    } catch {
      return 'Fecha inválida';
    }
  };

  const getEstadoColor = (estado: string) => {
    const estadoUpper = String(estado).toUpperCase();
    if (estadoUpper === 'ACTIVO') {
      return 'bg-green-100 text-green-800';
    } else if (estadoUpper === 'INACTIVO') {
      return 'bg-red-100 text-red-800';
    }
    return 'bg-gray-100 text-gray-800';
  };

  const getEstadoTexto = (estado: string) => {
    const estadoUpper = String(estado).toUpperCase();
    return estadoUpper === 'ACTIVO' ? 'Activo' : 'Inactivo';
  };

  const getRolTexto = (rol: string) => {
    const rolUpper = String(rol).toUpperCase();
    return rolUpper === 'COLABORADOR' ? 'Colaborador' : 'Administrador';
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-96">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden flex flex-col h-full">
      {/* Mensaje de éxito */}
      {successMessage && (
        <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3">
          ✅ {successMessage}
        </div>
      )}

      {/* Mensaje de error */}
      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3">
          ❌ {error}
        </div>
      )}

      {/* Header de la tabla */}
      <div className="bg-green-600 text-white px-6 py-4 flex-shrink-0">
        <h2 className="text-xl font-bold">Usuarios Registrados</h2>
        <p className="text-sm text-green-100">
          Total: {usuariosFiltrados.length} de {usuarios.length} usuarios
        </p>
      </div>

      {/* Tabla con scroll limitado */}
      <div className="flex-1 overflow-hidden flex flex-col">
        {usuariosFiltrados.length === 0 ? (
          <div className="flex-1 flex items-center justify-center">
            <p className="text-gray-500 text-center py-8">
              {usuarios.length === 0
                ? 'No hay usuarios registrados'
                : 'No se encontraron usuarios que coincidan con la búsqueda'}
            </p>
          </div>
        ) : (
          <div className="overflow-y-auto" style={{ maxHeight: '400px' }}>
            <table className="w-full">
              <thead className="bg-gray-100 border-b border-gray-300 sticky top-0 z-10">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">
                    Nombre
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">
                    Correo
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">
                    Rol
                  </th>
                  <th className="px-6 py-3 text-center text-sm font-semibold text-gray-700">
                    Estado
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">
                    Fecha Registro
                  </th>
                  <th className="px-6 py-3 text-center text-sm font-semibold text-gray-700">
                    Acciones
                  </th>
                </tr>
              </thead>
              <tbody>
                {usuariosFiltrados.map((usuario, index) => (
                  <tr
                    key={usuario.id}
                    className={`${
                      index % 2 === 0 ? 'bg-white' : 'bg-gray-50'
                    } border-b border-gray-200 hover:bg-blue-50 transition-colors`}
                  >
                    <td className="px-6 py-4 text-sm text-gray-900 font-medium">
                      {usuario.nombre}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-700">
                      {usuario.correo}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-700">
                      <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-800">
                        {getRolTexto(usuario.rol)}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span
                        className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${getEstadoColor(
                          usuario.estado
                        )}`}
                      >
                        {getEstadoTexto(usuario.estado)}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-700">
                      {formatDate(usuario.creado_en)}
                    </td>
                    <td className="px-6 py-4 text-center">
                      <div className="flex gap-2 justify-center">
                        {String(usuario.estado).toUpperCase() === 'ACTIVO' ? (
                          <button
                            onClick={() => handleInactivarUsuario(usuario.id)}
                            disabled={loadingActions.has(usuario.id)}
                            className="bg-red-500 hover:bg-red-600 disabled:bg-gray-400 text-white px-3 py-1 rounded text-xs font-medium transition-colors"
                            title="Inactivar usuario"
                          >
                            {loadingActions.has(usuario.id)
                              ? '⏳'
                              : 'Inactivar'}
                          </button>
                        ) : (
                          <button
                            onClick={() => handleActivarUsuario(usuario.id)}
                            disabled={loadingActions.has(usuario.id)}
                            className="bg-green-500 hover:bg-green-600 disabled:bg-gray-400 text-white px-3 py-1 rounded text-xs font-medium transition-colors"
                            title="Activar usuario"
                          >
                            {loadingActions.has(usuario.id)
                              ? '⏳'
                              : 'Activar'}
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="bg-gray-50 px-6 py-4 border-t border-gray-200 flex justify-between items-center flex-shrink-0">
        <p className="text-sm text-gray-600">
          Mostrando <span className="font-semibold">{usuariosFiltrados.length}</span>{' '}
          de <span className="font-semibold">{usuarios.length}</span> usuarios
        </p>
        <button
          onClick={fetchUsuarios}
          className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded text-sm font-medium transition-colors"
        >
          🔄 Actualizar
        </button>
      </div>
    </div>
  );
}