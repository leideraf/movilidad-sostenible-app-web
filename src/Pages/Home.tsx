"use client";
import BannerPublic from "../components/Banner/BannerPublic";
import BannerAdmin from "../components/Banner/BannerAdmin";

export default function Home() {
  const token = localStorage.getItem("token");

  return (
    <div className="flex flex-col gap-10">
      {/* 🔹 Banner público */}
      <BannerPublic />

      {/* 🔹 Contenido general */}
      <div className="px-6 md:px-10">
        <h2 className="text-3xl font-bold mb-4 text-emerald-700">
          Bienvenido a Movilidad Sostenible 🌍
        </h2>
        <p className="text-gray-600 max-w-3xl">
          Este espacio promueve la movilidad responsable y el ahorro de CO₂.
          Desde aquí puedes ver los eventos, noticias o campañas activas que
          los administradores publican mediante banners dinámicos.
        </p>
      </div>

      {/* 🔹 Panel de administración de banners (solo si hay token) */}
      {token && (
        <div className="px-6 md:px-10">
          <BannerAdmin />
        </div>
      )}
    </div>
  );
}

