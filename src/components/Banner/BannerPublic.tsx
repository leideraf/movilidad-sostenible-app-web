"use client";
import React, { useEffect, useState } from "react";
import { obtenerBannerActivo } from "../../services/bannerService";
import type { Banner } from "../../services/bannerService";

const BannerPublic: React.FC = () => {
  const [banner, setBanner] = useState<Banner | null>(null);

  useEffect(() => {
    const fetchBanner = async (): Promise<void> => {
      try {
        const res = await obtenerBannerActivo();
        setBanner(res.data || null);
      } catch {
        console.error("Error al cargar el banner activo");
      }
    };
    fetchBanner();
  }, []);

  if (!banner) return null;

  return (
    <div className="relative w-full h-[320px] md:h-[400px] overflow-hidden rounded-xl shadow-lg">
      <img
        src={banner.imagen_url}
        alt={banner.titulo}
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
        <h1 className="text-white text-2xl md:text-4xl font-bold text-center px-4 drop-shadow-lg">
          {banner.titulo}
        </h1>
      </div>
    </div>
  );
};

export default BannerPublic;


