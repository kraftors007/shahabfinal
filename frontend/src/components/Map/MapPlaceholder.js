"use client";

import { MapPin } from "lucide-react";

export default function MapPlaceholder({ fullScreen = false, location = "Lucknow" }) {
  const mapUrl = location
    ? `https://www.google.com/maps?q=${encodeURIComponent(location)}&output=embed`
    : "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d227822.60371356923!2d80.77770172924532!3d26.84859648495782";

  return (
    <div
      className={
        fullScreen
          ? "relative h-full w-full overflow-hidden bg-[#BDE3EE]"
          : "relative sticky top-10 h-[calc(76vh-75px)] lg:h-[calc(86vh-75px)] xl:h-[calc(96vh-75px)] 2xl:h-[calc(98vh-75px)] mt-[-11vh] w-full overflow-hidden border border-gray-100 bg-[#BDE3EE] shadow-sm"
      }
    >
      {/* Marker Icon Overlay */}
      {/* <div className="absolute top-1/2 left-1/2 z-50 -translate-x-1/2 -translate-y-1/2">
        <MapPin size={32} className="text-green-600 drop-shadow-xl" /> 
      </div> */}

      {/* Google Map Iframe */}
      <iframe
        src={mapUrl}
        width="100%"
        height="100%"
        style={{ border: 0 }}
        allowFullScreen
        loading="lazy"
      ></iframe>
    </div>
  );
}
