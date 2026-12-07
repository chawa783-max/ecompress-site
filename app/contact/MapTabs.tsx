"use client";
import { useState } from "react";

const cities = [
  { key: "nkt", label: "Nouakchott", addr: "Nouakchott, Mauritanie — sur rendez-vous", bbox: "-16.05,18.02,-15.92,18.15", marker: "18.0858,-15.9785" },
  { key: "bko", label: "Bamako", addr: "Bamako, Mali — sur rendez-vous", bbox: "-8.05,12.60,-7.95,12.68", marker: "12.6392,-8.0029" },
] as const;

export default function MapTabs() {
  const [city, setCity] = useState<(typeof cities)[number]>(cities[0]);
  return (
    <div className="bg-white border border-line rounded-2xl overflow-hidden shadow-card">
      <div className="flex gap-2 p-4 pb-0 text-sm">
        {cities.map((c) => (
          <button key={c.key} onClick={() => setCity(c)} className={`rounded-full px-4 py-1.5 font-medium ${city.key === c.key ? "bg-ink text-white" : "bg-slate-100 hover:bg-slate-200"}`}>
            📍 {c.label}
          </button>
        ))}
      </div>
      <div className="p-4">
        <iframe
          key={city.key}
          title={`Carte ECOMPRESS — ${city.label}`}
          src={`https://www.openstreetmap.org/export/embed.html?bbox=${city.bbox}&layer=mapnik&marker=${city.marker}`}
          className="w-full h-72 rounded-xl border border-line"
          loading="lazy"
        />
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mt-3 text-sm">
          <p className="text-slate-600">📍 {city.addr}</p>
          <a href={`https://www.openstreetmap.org/?mlat=${city.marker.split(",")[0]}&mlon=${city.marker.split(",")[1]}#map=13/${city.marker.split(",")[0]}/${city.marker.split(",")[1]}`} target="_blank" rel="noopener" className="font-semibold text-primary hover:underline shrink-0">Ouvrir dans OpenStreetMap →</a>
        </div>
      </div>
    </div>
  );
}
