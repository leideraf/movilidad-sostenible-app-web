// services/plantilla.ts
const API_BASE_URL = "http://127.0.0.1:8000";

export const obtenerPreguntas = async (token: string) => {
  const res = await fetch(`${API_BASE_URL}/formulario/listar?token=${token}`);
  if (!res.ok) throw new Error("Error al obtener preguntas");
  return res.json();
};

export const obtenerTiposTransporte = async (token: string) => {
  const res = await fetch(`${API_BASE_URL}/tipo-transporte/listar?token=${token}`);
  if (!res.ok) throw new Error("Error al obtener tipos de transporte");
  return res.json();
};
