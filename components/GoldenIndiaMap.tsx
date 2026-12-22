"use client";

import { useMemo, useState } from "react";
import { geoNaturalEarth1, geoPath, geoGraticule10 } from "d3-geo";
import { feature } from "topojson-client";
import type { Topology, GeometryCollection } from "topojson-specification";
import worldData from "world-atlas/countries-110m.json";

interface GlobalHub {
  id: string;
  name: string;
  native: string;
  dialect: string;
  coords: [number, number]; // [longitude, latitude]
  artists: string;
  isHQ?: boolean;
}

const HUBS: GlobalHub[] = [
  {
    id: "india",
    name: "India (Global HQ)",
    native: "भारत · 9+ Dialects",
    dialect: "Mumbai · Delhi · Chennai · Hyderabad · Kolkata · Bengaluru · Kochi · Chandigarh · Ahmedabad",
    coords: [77.5, 21.0],
    artists: "150+ Master Artists",
    isHQ: true,
  },
  {
    id: "north-america",
    name: "North America",
    native: "EN-US · ES-LATAM",
    dialect: "Los Angeles & New York · Hollywood & OTT Localization",
    coords: [-100.0, 39.5],
    artists: "30+ Native Talent",
  },
  {
    id: "latin-america",
    name: "Latin America",
    native: "Español · Português",
    dialect: "Mexico City & São Paulo · Series & Micro-Drama Dubbing",
    coords: [-55.0, -14.0],
    artists: "25+ Native Talent",
  },
  {
    id: "europe",
    name: "Europe",
    native: "FR · DE · ES · IT",
    dialect: "London, Paris & Berlin · Broadcast & Theatrical Lip-Sync",
    coords: [10.0, 50.5],
    artists: "35+ Native Talent",
  },
  {
    id: "middle-east",
    name: "Middle East",
    native: "العربية · Türkçe",
    dialect: "Dubai & Istanbul · Gulf Arabic & Turkish Drama Sync",
    coords: [51.0, 24.5],
    artists: "20+ Native Talent",
  },
  {
    id: "southeast-asia",
    name: "Southeast Asia",
    native: "Bahasa · ไทย · Tiếng Việt",
    dialect: "Singapore, Jakarta & Bangkok · Regional OTT Hubs",
    coords: [104.0, 3.5],
    artists: "22+ Native Talent",
  },
  {
    id: "east-asia",
    name: "East Asia",
    native: "日本語 · 한국어 · 中文",
    dialect: "Tokyo & Seoul · Anime, K-Drama & C-Drama Adaptation",
    coords: [137.0, 36.5],
    artists: "24+ Native Talent",
  },
  {
    id: "australia",
    name: "Oceania",
    native: "EN-AU · Pacific",
    dialect: "Sydney & Melbourne · Commercial & Documentary Voice",
    coords: [134.0, -25.0],
    artists: "12+ Native Talent",
  },
];

export default function GoldenIndiaMap() {
  const [activeHub, setActiveHub] = useState<GlobalHub | null>(null);

  const { countries, graticulePath, projectedHubs } = useMemo(() => {
    const topology = worldData as unknown as Topology<{
      countries: GeometryCollection<{ name?: string }>;
    }>;
    const geojson = feature(topology, topology.objects.countries);

    // Filter out Antarctica for a balanced editorial framing
    const filteredFeatures = geojson.features.filter(
      (f) => f.id !== "010" && f.properties?.name !== "Antarctica"
    );

    const projection = geoNaturalEarth1().fitExtent(
      [
        [16, 16],
        [944, 464],
      ],
      {
        type: "FeatureCollection",
        features: filteredFeatures,
      }
    );

    const pathGenerator = geoPath(projection);
    const graticule = pathGenerator(geoGraticule10()) || "";

    const countryPaths = filteredFeatures.map((f, idx) => ({
      id: String(f.id ?? idx),
      name: f.properties?.name ?? "",
      isIndia: f.id === "356" || f.properties?.name === "India",
      d: pathGenerator(f) || "",
    }));

    const hubsWithXY = HUBS.map((hub) => {
      const point = projection(hub.coords) || [0, 0];
      return {
        ...hub,
        x: point[0],
        y: point[1],
      };
    });

    return {
      countries: countryPaths,
      graticulePath: graticule,
      projectedHubs: hubsWithXY,
    };
  }, []);

  const hq = projectedHubs.find((h) => h.isHQ) || projectedHubs[0];
  const selectedHub = activeHub
    ? projectedHubs.find((h) => h.id === activeHub.id) || hq
    : hq;

  return (
    <div className="w-full rounded-3xl bg-[#FDF9F2]/95 border border-[#B88E44]/40 shadow-[0_20px_60px_rgba(184,142,68,0.18)] p-6 sm:p-10 relative overflow-hidden select-none card-interactive">
      {/* Background golden lighting glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px] bg-gradient-to-r from-[#D4AF6A]/22 via-[#EED08E]/18 to-transparent blur-[110px] pointer-events-none" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
        {/* Left Interactive Details Panel */}
        <div className="lg:col-span-4 flex flex-col justify-between h-full">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0C0A08] border border-[#D4AF6A]/50 mb-4 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-[#D4AF6A] animate-pulse" />
              <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-[#FAF0D8] font-semibold">
                GLOBAL VOICE NETWORK · INDIA HQ
              </span>
            </div>

            <h3 className="font-display text-3xl sm:text-4xl text-[#110E0B] font-medium leading-tight mb-3">
              World Acoustic Map
            </h3>
            <p className="text-xs sm:text-sm text-[#3C3024] font-sans leading-relaxed mb-6 font-normal">
              Anchored by our <strong className="text-[#110E0B] font-semibold">India Production Hub</strong>, EchoBridge connects 20+ regional and international dialects across 6 continents with native lip-sync fidelity.
            </p>

            {/* Selected Territory Spotlight Card */}
            <div
              key={selectedHub.id}
              className="p-5 rounded-2xl bg-[#0C0A08] border border-[#D4AF6A]/50 shadow-luxury mb-6 animate-card-popup"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="font-mono text-[10px] uppercase tracking-widest text-[#D4AF6A] font-semibold">
                  {selectedHub.isHQ ? "Global Production HQ · India" : "International Studio Corridor"}
                </span>
                <span className="text-xs font-mono text-[#FAF0D8] px-2.5 py-0.5 rounded-full bg-[#1A140E] border border-[#D4AF6A]/35">
                  {selectedHub.artists}
                </span>
              </div>
              <div className="flex flex-wrap items-baseline gap-2.5 mb-1">
                <span className="font-display text-2xl text-white font-semibold">
                  {selectedHub.name}
                </span>
                <span className="font-serif text-base text-[#F0D28C]">
                  ({selectedHub.native})
                </span>
              </div>
              <p className="text-xs text-[#CDBBB3] font-sans leading-relaxed">
                {selectedHub.dialect}
              </p>
            </div>
          </div>

          {/* Quick Hub Buttons */}
          <div className="flex flex-wrap gap-2 pt-2">
            {HUBS.map((hub) => (
              <button
                key={hub.id}
                onClick={() => setActiveHub(hub)}
                onMouseEnter={() => setActiveHub(hub)}
                className={`px-3 py-1.5 rounded-full text-xs font-mono transition-all duration-200 border hover:-translate-y-0.5 ${
                  selectedHub.id === hub.id
                    ? "bg-gradient-to-r from-[#F0D28C] via-[#D4AF6A] to-[#B88E44] text-[#0C0A08] font-bold border-[#D4AF6A] shadow-goldglow scale-[1.03]"
                    : "bg-[#EEDBBF] text-[#110E0B] border-[#B88E44]/40 hover:border-[#8C6319] font-medium"
                }`}
              >
                {hub.isHQ ? "★ India" : hub.name}
              </button>
            ))}
          </div>
        </div>

        {/* Right Real Geographic SVG World Map Highlighting India */}
        <div className="lg:col-span-8 relative flex items-center justify-center">
          <svg
            viewBox="0 0 960 480"
            className="w-full h-auto drop-shadow-[0_14px_28px_rgba(184,142,68,0.2)]"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <linearGradient id="worldGoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#F2DFB8" stopOpacity="0.95" />
                <stop offset="55%" stopColor="#D8B673" stopOpacity="0.85" />
                <stop offset="100%" stopColor="#B88E44" stopOpacity="0.8" />
              </linearGradient>

              <linearGradient id="indiaHighlightGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FFF5CC" />
                <stop offset="45%" stopColor="#D4AF37" />
                <stop offset="100%" stopColor="#8C6319" />
              </linearGradient>

              <linearGradient id="worldLineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#D4AF37" />
                <stop offset="50%" stopColor="#B88E44" />
                <stop offset="100%" stopColor="#8C6319" />
              </linearGradient>

              <filter id="goldGlow" x="-30%" y="-30%" width="160%" height="160%">
                <feGaussianBlur stdDeviation="3.5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Real Geographic Graticule */}
            <path
              d={graticulePath}
              stroke="rgba(184, 142, 68, 0.16)"
              strokeWidth="0.75"
              strokeDasharray="3 4"
              fill="none"
            />

            {/* Real World Country Polygons */}
            <g>
              {countries.map((country) =>
                country.isIndia ? null : (
                  <path
                    key={country.id}
                    d={country.d}
                    fill="url(#worldGoldGrad)"
                    stroke="rgba(140, 99, 25, 0.35)"
                    strokeWidth="0.6"
                    className="transition-opacity duration-200 hover:opacity-90"
                  />
                )
              )}

              {/* India Highlighted on Top */}
              {countries
                .filter((c) => c.isIndia)
                .map((india) => (
                  <path
                    key={india.id}
                    d={india.d}
                    fill="url(#indiaHighlightGrad)"
                    stroke="#110E0B"
                    strokeWidth="1.2"
                    filter="url(#goldGlow)"
                    className="cursor-pointer transition-all duration-300"
                    onClick={() => setActiveHub(HUBS[0])}
                    onMouseEnter={() => setActiveHub(HUBS[0])}
                  />
                ))}
            </g>

            {/* Radiating Acoustic Arcs from India HQ to Global Hubs */}
            <g fill="none">
              {projectedHubs
                .filter((h) => !h.isHQ)
                .map((hub) => {
                  const midX = (hq.x + hub.x) / 2;
                  const midY = Math.min(hq.y, hub.y) - 48;
                  const isCurActive = selectedHub.id === hub.id;

                  return (
                    <path
                      key={`arc-${hub.id}`}
                      d={`M ${hq.x} ${hq.y} Q ${midX} ${midY} ${hub.x} ${hub.y}`}
                      stroke={isCurActive ? "#110E0B" : "url(#worldLineGrad)"}
                      strokeWidth={isCurActive ? 2 : 1.2}
                      strokeDasharray={isCurActive ? "none" : "4 4"}
                      opacity={isCurActive ? 0.9 : 0.65}
                    />
                  );
                })}
            </g>

            {/* Hub Nodes */}
            {projectedHubs.map((hub) => {
              const isSelected = selectedHub.id === hub.id;

              return (
                <g
                  key={`hub-${hub.id}`}
                  transform={`translate(${hub.x}, ${hub.y})`}
                  className="cursor-pointer group"
                  onClick={() => setActiveHub(hub)}
                  onMouseEnter={() => setActiveHub(hub)}
                >
                  {hub.isHQ && (
                    <circle
                      r="18"
                      fill="none"
                      stroke="#8C6319"
                      strokeWidth="1.4"
                      opacity="0.6"
                      className="animate-ping"
                    />
                  )}

                  {isSelected && (
                    <circle
                      r="12"
                      fill="none"
                      stroke="#110E0B"
                      strokeWidth="1.6"
                      opacity="0.85"
                    />
                  )}

                  <circle
                    r={hub.isHQ ? 6.5 : isSelected ? 5.5 : 4.2}
                    fill={hub.isHQ ? "#FFFDF7" : isSelected ? "#110E0B" : "#8C6319"}
                    stroke={hub.isHQ ? "#110E0B" : "#FFFDF7"}
                    strokeWidth="1.4"
                    filter="url(#goldGlow)"
                    className="transition-transform duration-200 group-hover:scale-125"
                  />
                  <circle r={hub.isHQ ? 2.5 : 1.5} fill={hub.isHQ ? "#110E0B" : "#FFFDF7"} />

                  {/* Label */}
                  <text
                    x={hub.isHQ ? 0 : hub.x > 640 ? 10 : -10}
                    y={hub.isHQ ? 22 : 3.5}
                    textAnchor={hub.isHQ ? "middle" : hub.x > 640 ? "start" : "end"}
                    fill={isSelected || hub.isHQ ? "#110E0B" : "#3C3024"}
                    fontSize={hub.isHQ ? "10.5" : isSelected ? "10" : "8.8"}
                    fontFamily="monospace"
                    fontWeight={hub.isHQ || isSelected ? "700" : "600"}
                    className="pointer-events-none"
                  >
                    {hub.isHQ ? "INDIA (HQ)" : hub.name}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      </div>
    </div>
  );
}
