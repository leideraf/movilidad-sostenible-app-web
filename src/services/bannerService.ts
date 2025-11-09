import Api from "./Api";
import type { ApiResponse } from "./Api";

export interface Banner {
  id: number;
  titulo: string;
  imagen_url: string;
  fecha_publicacion: string;
  is_active?: boolean;
}

// 📋 Listar todos los banners
export const listarBanners = async (): Promise<ApiResponse<Banner[]>> => {
  return Api.get("/banners/listar");
};

// ➕ Subir nuevo banner
export const subirBanner = async (formData: FormData): Promise<ApiResponse<Banner>> => {
  return Api.post("/banners/subir", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
};

// ✏️ Actualizar banner
export const actualizarBanner = async (
  id: number,
  formData: FormData
): Promise<ApiResponse<Banner>> => {
  return Api.put(`/banners/${id}`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
};

// ❌ Eliminar banner
export const eliminarBanner = async (id: number): Promise<ApiResponse<void>> => {
  return Api.delete(`/banners/${id}`);
};

// ✅ Activar banner (solo uno visible en la app)
export const activarBanner = async (id: number): Promise<ApiResponse<Banner>> => {
  return Api.put(`/banners/${id}/activar`);
};

// 🔹 Obtener el banner activo (para la app móvil)
export const obtenerBannerActivo = async (): Promise<ApiResponse<Banner>> => {
  return Api.get("/banners/activo");
};


