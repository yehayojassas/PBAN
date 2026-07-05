"use client";

import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import { useRouter } from "next/navigation";
import { restaurants } from "@/data/restaurants";
import { useAppStore } from "@/store/useAppStore";
import type { CouleurCarte } from "@/types";

const pinColor: Record<CouleurCarte, string> = {
  vert: "#7FB539",
  corail: "#EE6C5A",
  jaune: "#F2C14E",
};

/** Marqueur « goutte » coloré (évite les icônes Leaflet par défaut cassées par le bundler). */
function makeIcon(color: string, selected: boolean) {
  const size = selected ? 34 : 26;
  return L.divIcon({
    className: "",
    html: `<div style="
      width:${size}px;height:${size}px;border-radius:50% 50% 50% 0;
      background:${color};transform:rotate(-45deg);
      border:3px solid #fff;box-shadow:0 3px 8px rgba(20,20,20,.35);
      ${selected ? "outline:3px solid rgba(20,20,20,.25);outline-offset:2px;" : ""}
    "></div>`,
    iconSize: [size, size],
    iconAnchor: [size / 2, size],
    popupAnchor: [0, -size + 4],
  });
}

export function RealMap() {
  const router = useRouter();
  const selectRestaurant = useAppStore((s) => s.selectRestaurant);
  const selectedSlug = useAppStore((s) => s.restaurantSlug);

  function commander(slug: string) {
    selectRestaurant(slug);
    router.push(`/${slug}`);
  }

  return (
    <div className="h-[300px] sm:h-[380px] lg:h-[440px] w-full">
    <MapContainer
      center={[46.52, 6.63]}
      zoom={9}
      scrollWheelZoom={false}
      style={{ height: "100%", width: "100%", borderRadius: "18px" }}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {restaurants.map((r) => (
        <Marker
          key={r.slug}
          position={[r.coords.lat, r.coords.lng]}
          icon={makeIcon(pinColor[r.couleurCarte], selectedSlug === r.slug)}
        >
          <Popup>
            <div style={{ minWidth: 160, fontFamily: "var(--font-sans)" }}>
              <strong style={{ fontFamily: "var(--font-round)", fontSize: 15 }}>{r.nom}</strong>
              <div style={{ color: "#555", fontSize: 12, margin: "4px 0 8px" }}>
                {r.adresse}, {r.npa} {r.ville}
              </div>
              <button
                type="button"
                onClick={() => commander(r.slug)}
                style={{
                  background: "#141414",
                  color: "#fff",
                  border: "none",
                  borderRadius: 999,
                  padding: "6px 14px",
                  fontWeight: 600,
                  cursor: "pointer",
                  fontFamily: "var(--font-round)",
                }}
              >
                Commander →
              </button>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
    </div>
  );
}
