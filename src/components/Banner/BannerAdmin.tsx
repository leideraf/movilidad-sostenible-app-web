"use client";
import React, { useEffect, useState } from "react";
import Swal from "sweetalert2";
import {
  listarBanners,
  subirBanner,
  eliminarBanner,
  activarBanner,
  actualizarBanner,
} from "../../services/bannerService";
import type { Banner } from "../../services/bannerService";

const BannerAdmin: React.FC = () => {
  const [banners, setBanners] = useState<Banner[]>([]);
  const [titulo, setTitulo] = useState("");
  const [imagen, setImagen] = useState<File | null>(null);
  const [editBanner, setEditBanner] = useState<Banner | null>(null);
  const [newTitle, setNewTitle] = useState("");
  const [newImage, setNewImage] = useState<File | null>(null);

  // ============================
  // Cargar banners al inicio
  // ============================
  useEffect(() => {
    fetchBanners();
  }, []);

  const fetchBanners = async (): Promise<void> => {
    try {
      const res = await listarBanners();
      setBanners(res.data || []);
    } catch {
      Swal.fire("Error", "No se pudieron cargar los banners", "error");
    }
  };

  // ============================
  // Subir nuevo banner
  // ============================
  const handleSubmit = async (e: React.FormEvent): Promise<void> => {
    e.preventDefault();

    if (!titulo || !imagen) {
      Swal.fire("Error", "Debes agregar una imagen y un título", "error");
      return;
    }

    const formData = new FormData();
    formData.append("titulo", titulo);
    formData.append("imagen", imagen);

    try {
      await subirBanner(formData);
      Swal.fire("Subido", "Banner subido correctamente", "success");
      setTitulo("");
      setImagen(null);
      fetchBanners();
    } catch {
      Swal.fire("Error", "No se pudo subir el banner", "error");
    }
  };

  // ============================
  // Eliminar banner
  // ============================
  const handleDelete = async (id: number): Promise<void> => {
    Swal.fire({
      title: "¿Eliminar banner?",
      text: "Esta acción no se puede deshacer",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Sí, eliminar",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await eliminarBanner(id);
          Swal.fire("Eliminado", "Banner eliminado correctamente", "success");
          fetchBanners();
        } catch {
          Swal.fire("Error", "No se pudo eliminar el banner", "error");
        }
      }
    });
  };

  // ============================
  // Activar banner (app móvil)
  // ============================
  const handleActivar = async (id: number): Promise<void> => {
    try {
      await activarBanner(id);
      Swal.fire("Activado", "Banner seleccionado para la app móvil", "success");
      fetchBanners();
    } catch {
      Swal.fire("Error", "No se pudo activar el banner", "error");
    }
  };

  // ============================
  // Iniciar edición
  // ============================
  const handleEdit = (banner: Banner): void => {
    setEditBanner(banner);
    setNewTitle(banner.titulo);
    setNewImage(null);
  };

  // ============================
  // Guardar cambios
  // ============================
  const handleUpdate = async (e: React.FormEvent): Promise<void> => {
    e.preventDefault();
    if (!editBanner) return;

    const formData = new FormData();
    if (newTitle.trim() !== "") formData.append("titulo", newTitle);
    if (newImage) formData.append("imagen", newImage);

    if (!formData.has("titulo") && !formData.has("imagen")) {
      Swal.fire("Atención", "No realizaste ningún cambio", "info");
      return;
    }

    try {
      await actualizarBanner(editBanner.id, formData);
      Swal.fire("Actualizado", "El banner se actualizó correctamente", "success");
      setEditBanner(null);
      setNewTitle("");
      setNewImage(null);
      fetchBanners();
    } catch {
      Swal.fire("Error", "No se pudo actualizar el banner", "error");
    }
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-2xl font-bold text-emerald-700 mb-6">
        🖼️ Administración de Banners
      </h1>

      {/* Formulario para subir nuevo */}
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-xl shadow-md mb-8"
      >
        <div className="flex flex-col md:flex-row gap-4">
          <input
            type="text"
            placeholder="Título o frase del banner"
            value={titulo}
            onChange={(e) => setTitulo(e.target.value)}
            className="flex-1 border border-gray-300 p-2 rounded-lg"
          />
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setImagen(e.target.files?.[0] || null)}
            className="border border-gray-300 p-2 rounded-lg"
          />
          <button
            type="submit"
            className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2 rounded-lg transition"
          >
            Subir
          </button>
        </div>
      </form>

      {/* Lista de banners existentes */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {banners.map((banner) => (
          <div
            key={banner.id}
            className={`border rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition ${
              banner.is_active ? "border-emerald-500" : ""
            }`}
          >
            <img
              src={banner.imagen_url}
              alt={banner.titulo}
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <p className="font-semibold text-gray-800 mb-1">{banner.titulo}</p>
              <p className="text-xs text-gray-500 mb-3">
                Publicado: {banner.fecha_publicacion}
              </p>

              <div className="flex justify-between items-center">
                <button
                  onClick={() => handleActivar(banner.id)}
                  className={`px-3 py-1 rounded-md font-medium transition ${
                    banner.is_active
                      ? "bg-emerald-600 text-white"
                      : "bg-gray-200 hover:bg-emerald-100 text-gray-800"
                  }`}
                >
                  {banner.is_active ? "Activo ✅" : "Elegir imagen"}
                </button>

                <button
                  onClick={() => handleEdit(banner)}
                  className="text-blue-600 hover:text-blue-800 font-medium"
                >
                  Editar
                </button>

                <button
                  onClick={() => handleDelete(banner.id)}
                  className="text-red-600 hover:text-red-800 font-medium"
                >
                  Eliminar
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Formulario de edición (visible debajo) */}
      {editBanner && (
        <form
          onSubmit={handleUpdate}
          className="bg-white p-6 rounded-xl shadow-md mt-10 border-t-4 border-emerald-500"
        >
          <h2 className="text-xl font-bold text-emerald-700 mb-4">
            ✏️ Editar banner seleccionado
          </h2>
          <div className="flex flex-col md:flex-row gap-4">
            <input
              type="text"
              placeholder="Nueva frase o título"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              className="flex-1 border border-gray-300 p-2 rounded-lg"
            />
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setNewImage(e.target.files?.[0] || null)}
              className="border border-gray-300 p-2 rounded-lg"
            />
          </div>

          <div className="flex justify-end gap-3 mt-6">
            <button
              type="button"
              onClick={() => setEditBanner(null)}
              className="bg-gray-200 px-4 py-2 rounded-md hover:bg-gray-300"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="bg-emerald-600 text-white px-4 py-2 rounded-md hover:bg-emerald-700"
            >
              Guardar cambios
            </button>
          </div>
        </form>
      )}
    </div>
  );
};

export default BannerAdmin;




