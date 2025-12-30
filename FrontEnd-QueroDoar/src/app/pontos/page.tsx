"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import dynamic from "next/dynamic";
import NavbarPontos from "@/components/pontos/NavbarPontos";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

const MapContainer = dynamic(() => import("react-leaflet").then((m) => m.MapContainer), { ssr: false });
const TileLayer = dynamic(() => import("react-leaflet").then((m) => m.TileLayer), { ssr: false });
const Marker = dynamic(() => import("react-leaflet").then((m) => m.Marker), { ssr: false });
const Popup = dynamic(() => import("react-leaflet").then((m) => m.Popup), { ssr: false });

const ACCENT = "#FA525B";

/* ---------- helpers ---------- */
function escapeRegExp(string: string) {
  return string.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function highlightText(text: string, q: string) {
  if (!q) return <>{text}</>;
  const parts = text.split(new RegExp(`(${escapeRegExp(q)})`, "ig"));
  return (
    <>
      {parts.map((part, i) =>
        part.toLowerCase() === q.toLowerCase() ? (
          <span key={i} style={{ color: ACCENT, fontWeight: 600 }}>
            {part}
          </span>
        ) : (
          <span key={i}>{part}</span>
        )
      )}
    </>
  );
}
function makeIcon(url: string, size = 40) {
  return L.icon({
    iconUrl: url,
    iconSize: [size, size],
    iconAnchor: [size / 2, size],
    popupAnchor: [0, -size],
    className: "marker-icon",
  });
}

/* ---------- types ---------- */
type Point = {
  id: number;
  name: string;
  lat: number;
  lon: number;
  photo: string;
  description: string;
  address: string;
  phone: string;
  responsible: string;
  responsiblePhoto: string;
  icon: string;
  mapsUrl?: string;
};

export default function PontosPage() {
  const [userLocation, setUserLocation] = useState<[number, number] | null>(null);
  const [points, setPoints] = useState<Point[]>([]);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Point[]>([]);
  const [selected, setSelected] = useState<Point | null>(null);
  const [hoverInfo, setHoverInfo] = useState<{ x: number; y: number; point: Point } | null>(null);

  // search UI states
  const [boxExpanded, setBoxExpanded] = useState(false); // box is visible always; this indicates that user clicked/focused it
  const [showResults, setShowResults] = useState(false);
  const [showAllResults, setShowAllResults] = useState(false);

  const searchRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const mapRef = useRef<any>(null);

  useEffect(() => {
    const pts: Point[] = [
      {
        id: 1,
        name: "UniEVANGÉLICA",
        lat: -16.29173,
        lon: -48.94345,
        photo: "/pontos/iconeunievangelica.jpg",
        description: "Campus UniEVANGÉLICA — recebe doações de bens não pereciveis. — Anápolis, GO",
        address: "Av. Universitária Km. 3,5 — Cidade Universitária, Anápolis - GO",
        phone: "(62) 3310-6600",
        responsible: "Mariana Silva",
        responsiblePhoto: "/pontos/uniiconsearch.png",
        icon: "/pontos/uniiconsearch.png",
        mapsUrl: "https://maps.app.goo.gl/UZJS4rbBr9YKgcr27?g_st=aw",
      },
      {
        id: 2,
        name: "Anashopping",
        lat: -16.302362,
        lon: -48.948433,
        photo: "/pontos/iconeanashopping.jpg",
        description: "Anashopping — ponto de doações parceiro. — Anápolis, GO",
        address: "Avenida Universitária, nº 2221 — Santa Isabel, Anápolis - GO",
        phone: "(62) 3333-1300",
        responsible: "Carlos Mendes",
        responsiblePhoto: "/pontos/anashoppingiconsearch.png",
        icon: "/pontos/anashoppingiconsearch.png",
        mapsUrl: "https://maps.app.goo.gl/y11132uecQfM9sEY7?g_st=aw",
      },
      {
        id: 3,
        name: "APAE",
        lat: -16.297031,
        lon: -48.9391901,
        photo: "/pontos/iconeapae.jpeg",
        description: "APAE Anápolis — coleta itens essenciais. — Anápolis, GO",
        address: "R. Joaquim P. B. Arantes, 350 — Bougainville, Anápolis - GO",
        phone: "(62) 3098-2525",
        responsible: "Ana Pereira",
        responsiblePhoto: "/pontos/apaeiconsearch.png",
        icon: "/pontos/apaeiconsearch.png",
        mapsUrl: "https://maps.app.goo.gl/wGbJe3S9Q6eLi8xQA?g_st=aw",
      },
    ];

    setPoints(pts);
    setResults(pts);

    // geolocate user, fallback to near first point
    navigator.geolocation.getCurrentPosition(
      (pos) => setUserLocation([pos.coords.latitude, pos.coords.longitude]),
      () => setUserLocation([pts[0].lat - 0.005, pts[0].lon])
    );
  }, []);

  /* ---------- search logic (intelligent) ---------- */
  useEffect(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      setResults(points.slice(0, 6));
      setShowResults(false);
      return;
    }
    const starts = points.filter(
      (p) => p.name.toLowerCase().startsWith(q) || p.address.toLowerCase().startsWith(q)
    );
    const contains = points.filter(
      (p) =>
        !p.name.toLowerCase().startsWith(q) &&
        (p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q) || p.address.toLowerCase().includes(q))
    );
    setResults([...starts, ...contains]);
    setShowResults(true);
    setShowAllResults(false);
  }, [query, points]);

  /* ---------- click outside search -> hide results instantly (but keep box visible) ---------- */
  useEffect(() => {
    function handleDocDown(e: MouseEvent) {
      const el = searchRef.current;
      const target = e.target as Node | null;
      if (!el) return;
      if (target && !el.contains(target)) {
        // clicked outside search area -> hide results immediately (no transition)
        setShowResults(false);
        setShowAllResults(false);
        // keep boxExpanded true (box stays visible)
      }
    }
    document.addEventListener("mousedown", handleDocDown);
    return () => document.removeEventListener("mousedown", handleDocDown);
  }, []);

  /* ---------- map click hides results too ---------- */
  function handleMapClick() {
    setShowResults(false);
    setShowAllResults(false);
  }

  const initialCenter = useMemo(
    () =>
      userLocation
        ? userLocation
        : points[0]
        ? [points[0].lat - 0.002, points[0].lon]
        : [-16.29173, -48.94345],
    [userLocation, points]
  );

  /* ---------- select point (click) ---------- */
  function handleSelect(p: Point) {
    setSelected(p);
    // close results
    setShowResults(false);
    setShowAllResults(false);
    // fly to the point
    setTimeout(() => {
      if (mapRef.current) mapRef.current.flyTo([p.lat, p.lon], 16, { animate: true, duration: 1.0 });
    }, 80);
  }

  /* ---------- marker hover -> mini-card that follows mouse ---------- */
  function handleMarkerHover(e: any, p: Point) {
    if (!mapRef.current) return;
    try {
      const containerPoint = mapRef.current.latLngToContainerPoint(e.latlng);
      const rect = mapRef.current.getContainer().getBoundingClientRect();
      setHoverInfo({ x: rect.left + containerPoint.x, y: rect.top + containerPoint.y, point: p });
    } catch {
      setHoverInfo({ x: window.innerWidth / 2, y: window.innerHeight / 2, point: p });
    }
  }
  function handleMarkerOut() {
    setHoverInfo(null);
  }

  /* ---------- marker icons (all use project logo), selected grows ---------- */
  function markerIconFor(p: Point) {
    const isSelected = selected && selected.id === p.id;
    const size = isSelected ? 56 : 40;
    return makeIcon("/logocolorida.png", size);
  }
  const userIcon = makeIcon("/pontos/user.png", 44);

  /* ---------- limited results: 3 by default ---------- */
  const limitedResults = !showAllResults ? results.slice(0, 3) : results;

  /* ---------- open box on click (box visible always; clicking expands list area) ---------- */
  function onBoxClick() {
    setBoxExpanded(true);
    if (query.trim() !== "") setShowResults(true);
    setTimeout(() => inputRef.current?.focus(), 40);
  }

  /* ---------- open maps link ---------- */
  function onGotoMaps(p: Point | null) {
    if (p?.mapsUrl) window.open(p.mapsUrl, "_blank");
  }

  return (
    <div className="relative w-full min-h-screen bg-gray-50">
      {/* NAVBAR: use only NavbarPontos */}
      <NavbarPontos />

      {/* MAP */}
      <div className="pt-[80px]">
        <div className="relative z-0 h-[calc(100vh-80px)]">
          <MapContainer
            center={initialCenter as any}
            zoom={14}
            whenCreated={(map) => {
              mapRef.current = map;
              map.on("click", handleMapClick);
            }}
            className="w-full h-full"
          >
            {/* Carto Light clean tiles */}
            <TileLayer url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}.png" attribution='&copy; OpenStreetMap contributors & CartoDB' />

            {/* user location */}
            {userLocation && (
              <Marker position={userLocation} icon={userIcon}>
                <Popup>Você está aqui</Popup>
              </Marker>
            )}

            {/* donation markers */}
            {points.map((p) => (
              <Marker
                key={p.id}
                position={[p.lat, p.lon]}
                icon={markerIconFor(p)}
                eventHandlers={{
                  click: () => handleSelect(p),
                  mouseover: (e: any) => handleMarkerHover(e, p),
                  mousemove: (e: any) => handleMarkerHover(e, p),
                  mouseout: handleMarkerOut,
                }}
              />
            ))}
          </MapContainer>
        </div>
      </div>

    {/* SEARCH BOX — preset médio, alinhado à esquerda */}
<div className="absolute top-0 left-0 w-full flex justify-start pointer-events-none">
  <div ref={searchRef} className="w-[460px] mt-27 ml-20 pointer-events-auto">
    <div className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden">

      {/* INPUT AREA */}
      <div
        className="flex items-center gap-3 px-4 py-3 cursor-text"
        onClick={onBoxClick}
      >
        {/* ICON */}
        <div className="w-11 h-11 bg-gray-100 rounded-xl flex items-center justify-center text-gray-500">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="7"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          </svg>
        </div>

        {/* INPUT */}
        <input
          ref={inputRef}
          className="flex-1 bg-transparent outline-none text-gray-800 placeholder:text-gray-400 text-base"
          placeholder="Pesquisar pontos (ex: Praça, Anápolis)..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => {
            setBoxExpanded(true);
            if (query.trim() !== "") setShowResults(true);
          }}
          aria-label="Pesquisar pontos"
        />

        {/* HIDE RESULTS BUTTON */}
        <button
          onClick={() => {
            setShowResults(false);
            setShowAllResults(false);
            inputRef.current?.blur();
          }}
          className="text-gray-500 px-3 py-2 rounded-md hover:bg-gray-100 cursor-pointer"
          aria-label="Fechar lista"
        >
          ⤫
        </button>

        {/* CLEAR INPUT */}
        {query && (
          <button onClick={() => setQuery("")} className="text-gray-400 px-2 cursor-pointer text-base" aria-label="Limpar pesquisa">
            ✕
          </button>
        )}
      </div>

      {/* RESULTS PANEL */}
      <div className="max-h-72 overflow-auto">
        {query.trim() === "" ? null : !showResults ? (
          <div className="px-4 py-4 text-center text-gray-500">Resultados ocultos — clique na caixa para ver</div>
        ) : results.length === 0 ? (
          <div className="px-4 py-6 text-center text-gray-500">Nenhum resultado</div>
        ) : (
          <>

                  {limitedResults.map((r) => (
                    <button
                      key={r.id}
                      onClick={() => handleSelect(r)}
                      className="w-full flex items-start gap-3 px-4 py-3 hover:bg-gray-50 cursor-pointer"
                    >
                      <div className="w-12 h-12 rounded-lg bg-white shadow-inner flex items-center justify-center">
                        <img src={r.icon} className="w-8 h-8 object-contain" alt={r.name} />
                      </div>

                      <div className="flex-1 text-left">
                        <div className="font-semibold text-gray-900">{highlightText(r.name, query)}</div>
                        <div className="text-sm text-gray-500 mt-1">{highlightText(r.description, query)}</div>
                      </div>

                      <div className="text-gray-400">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="2">
                          <path d="M9 18l6-6-6-6"></path>
                        </svg>
                      </div>
                    </button>
                  ))}

                  {results.length > 3 && !showAllResults && (
                    <div className="px-4 py-2 text-center">
                      <button onClick={() => setShowAllResults(true)} className="text-sm" style={{ color: ACCENT }} aria-label="Ver mais resultados">
                        Ver mais
                      </button>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* HOVER MINICARD (colado no mouse) - appears while hovering a marker */}
      {hoverInfo && hoverInfo.point && (
        <div
          style={{
            position: "fixed",
            left: hoverInfo.x + 12,
            top: hoverInfo.y - 110,
            zIndex: 80,
            pointerEvents: "none",
          }}
          className="w-64 bg-white rounded-lg shadow-2xl border border-gray-200 p-3"
        >
          <div className="w-full h-20 overflow-hidden rounded-md">
            <img src={hoverInfo.point.photo} className="w-full h-full object-cover" alt={hoverInfo.point.name} />
          </div>
          <div className="mt-2 font-semibold text-gray-900">{hoverInfo.point.name}</div>
          <div className="text-sm text-gray-500">Responsável pela coleta: {hoverInfo.point.responsible}</div>
        </div>
      )}

      {/* RIGHT-SIDE CARD (kept layout; icons fixed; cursor pointer) */}
      {selected && (
        <div className="fixed right-8 top-28 z-50 w-[480px] bg-white rounded-2xl shadow-2xl border border-gray-200 p-4">
          <div className="flex justify-end">
            <button onClick={() => setSelected(null)} className="text-gray-500 hover:text-gray-700 cursor-pointer" aria-label="Fechar">
              ✕
            </button>
          </div>

          <div className="w-full h-48 rounded-lg overflow-hidden">
            <img src={selected.photo} className="w-full h-full object-cover" alt={selected.name} />
          </div>

          <div className="mt-3 flex items-center gap-3">
            <img src={selected.responsiblePhoto} className="w-12 h-12 rounded-full object-cover" alt={selected.responsible} />
            <div>
              <div className="font-semibold text-gray-900">{selected.name}</div>
              <div className="text-sm text-gray-500">Responsável pela coleta: {selected.responsible}</div>
            </div>
          </div>

          <div className="mt-3 text-sm text-gray-600">{selected.description}</div>

          <div className="mt-3 text-sm text-gray-700 space-y-2">
            <div className="flex items-center gap-2">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" className="inline-block">
                <path d="M21 10c0 7-9 11-9 11s-9-4-9-11a9 9 0 1 1 18 0z"></path>
              </svg>
              <span>{selected.address}</span>
            </div>

            <div className="flex items-center gap-2">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" className="inline-block">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.63A2 2 0 0 1 4.11 2h3"></path>
              </svg>
              <span>{selected.phone}</span>
            </div>
          </div>

          <div className="mt-4 flex gap-2">
            <button
              onClick={() => onGotoMaps(selected)}
              className="flex-1"
              style={{ background: ACCENT, color: "white", padding: 10, borderRadius: 10, cursor: "pointer" }}
            >
              Ir até
            </button>
            <button className="flex-1 border border-gray-200 py-2 rounded-lg cursor-pointer">Mais detalhes</button>
          </div>
        </div>
      )}
    </div>
  );
}
