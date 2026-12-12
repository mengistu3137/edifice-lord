import React, { useState, useEffect, useRef } from "react";
import {
  Layers,
  ArrowDown,
  Building,
  ArrowLeftRight,
  FileSignature,
  CalendarCheck,
  CheckCircle2,
  Sparkles,
  Play,
  Pause,
  MapPin,
} from "lucide-react";
import { formatEtb } from "../../../lib/formatters.js";
import { SPATIAL_IMAGES, UNIT_TYPE_IMAGES } from "../../../utils/media.js";
import { ResilientImage } from "../../../components/common/ResilientImage.jsx";

const PERSPECTIVES = [
  { id: "facade", label: "Shopfront Facade", icon: Layers },
  { id: "interior", label: "Interior Volume", icon: ArrowDown },
  { id: "executive", label: "Executive Space", icon: Building },
  { id: "floorplan", label: "CAD Layout", icon: ArrowLeftRight },
];

export function LandingHeroShowcase({
  featuredUnits = [],
  activeUnit,
  onSelectUnit,
  onApplyLease,
  onScheduleInspection,
}) {
  const [perspective, setPerspective] = useState("facade");
  const [panOffset, setPanOffset] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [progress, setProgress] = useState(0);
  const timerRef = useRef(null);
  const progressIntervalRef = useRef(null);

  const CYCLE_INTERVAL = 7000;

  useEffect(() => {
    if (!isAutoPlaying) {
      clearInterval(timerRef.current);
      clearInterval(progressIntervalRef.current);
      setProgress(0);
      return;
    }

    const stepMs = 50;
    progressIntervalRef.current = setInterval(() => {
      setProgress((prev) => Math.min(100, prev + (stepMs / CYCLE_INTERVAL) * 100));
    }, stepMs);

    timerRef.current = setInterval(() => {
      setPerspective((curr) => {
        const idx = PERSPECTIVES.findIndex((p) => p.id === curr);
        const nextIdx = (idx + 1) % PERSPECTIVES.length;
        return PERSPECTIVES[nextIdx].id;
      });
      setProgress(0);
    }, CYCLE_INTERVAL);

    return () => {
      clearInterval(timerRef.current);
      clearInterval(progressIntervalRef.current);
    };
  }, [isAutoPlaying, perspective]);

  if (!activeUnit) return null;

  const getImageForPerspective = () => {
    if (perspective === "facade") {
      return UNIT_TYPE_IMAGES[activeUnit.unitType] || SPATIAL_IMAGES.facade;
    }
    if (perspective === "interior") {
      return SPATIAL_IMAGES.interior;
    }
    if (perspective === "executive") {
      return SPATIAL_IMAGES.officeReady;
    }
    return SPATIAL_IMAGES.atriumLobby;
  };

  const perspectiveDetails = {
    facade: {
      tag: "Storefront & Street Elevation",
      title: `${activeUnit.unitNumber} · ${activeUnit.headline}`,
      summary:
        "Full-height frameless acoustic glass fronting the active commercial promenade with continuous customer footfall.",
      badge: "High Visibility Frontage",
    },
    interior: {
      tag: "Move-In Ready Interior Volume",
      title: `${activeUnit.specs.areaSqm} m² Open Commercial Volume`,
      summary:
        "Wide-column spacing, natural daylight exposure, and polished stone flooring ready for luxury retail or executive workspace setup.",
      badge: "Immediate Handover",
    },
    executive: {
      tag: "Executive Horizon & Outlook",
      title: `Prime Commercial Floor · ${activeUnit.buildingName}`,
      summary:
        "Panoramic floor-to-ceiling city views, sound-insulated glass line, and high-speed elevator access directly to the corporate lobby.",
      badge: "Move-In Ready",
    },
    floorplan: {
      tag: "Architectural CAD Layout",
      title: `CAD Floor Plan · ${activeUnit.specs.areaSqm} m² Net Leasable`,
      summary:
        "Optimized rectangular layout allowing maximum customer flow, clear merchandising walls, and direct access from the central atrium corridor.",
      badge: "Zero Dead Space",
    },
  };

  const currentInfo = perspectiveDetails[perspective];

  return (
    <section className="relative w-full bg-[#02132b] text-white overflow-hidden border-b border-primary-950 shadow-2xl">
      {/* ── Top Bar: High-Contrast Unit Pills ── */}
      <div className="relative z-30 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0da6f2] text-white text-[11px] font-extrabold shadow-sm">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Interactive Space Showcase</span>
          </span>

          <button
            type="button"
            onClick={() => setIsAutoPlaying(!isAutoPlaying)}
            className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 hover:bg-white/25 border border-white/20 text-xs font-bold text-white transition-colors cursor-pointer"
          >
            {isAutoPlaying ? (
              <Pause className="w-3 h-3 text-[#0da6f2]" />
            ) : (
              <Play className="w-3 h-3 text-emerald-400" />
            )}
            <span>{isAutoPlaying ? "Auto-Tour" : "Paused"}</span>
          </button>
        </div>

        {/* Featured Units Switcher (Bright White & Cyan Pills) */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-0.5">
          {featuredUnits.slice(0, 5).map((unit) => {
            const isSelected = unit.id === activeUnit.id;
            return (
              <button
                key={unit.id}
                type="button"
                onClick={() => {
                  onSelectUnit(unit);
                  setProgress(0);
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                  isSelected
                    ? "bg-[#0da6f2] text-white shadow-md scale-105"
                    : "bg-white/10 hover:bg-white/20 border border-white/15 text-white"
                }`}
              >
                <span className="font-mono">{unit.unitNumber}</span>
                <span className="mx-1 text-white/70">·</span>
                <span className="text-white font-semibold">{unit.specs.areaSqm} m²</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ── Main Viewport ── */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8 pt-2">
        <div className="relative h-[540px] sm:h-[600px] lg:h-[640px] w-full overflow-hidden rounded-3xl border border-white/20 bg-slate-950 shadow-2xl">
          {/* Photos: Facade / Interior / Executive */}
          {perspective !== "floorplan" ? (
            <div className="absolute inset-0 transition-all duration-700 ease-out">
              <div
                style={{
                  transform:
                    perspective === "interior"
                      ? `scale(1.12) translate3d(${panOffset}%, 0, 0)`
                      : "scale(1.02)",
                }}
                className="h-full w-full transition-transform duration-300 ease-out"
              >
                <ResilientImage
                  src={getImageForPerspective()}
                  alt={currentInfo.title}
                  fallbackTitle={`${activeUnit.unitNumber} · Ready for Occupancy`}
                  className="h-full w-full object-cover"
                />
              </div>

              {/* Protective Dark Backdrop Gradient (Ensures White Text is 100% Readable) */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/40 to-transparent" />

              {/* Pan Slider for Interior */}
              {perspective === "interior" && (
                <div className="absolute top-5 right-5 z-20 rounded-2xl bg-black/75 backdrop-blur-xl border border-white/25 px-4 py-2 flex items-center gap-3">
                  <span className="text-xs font-bold text-white">Rotate View</span>
                  <input
                    type="range"
                    min={-12}
                    max={12}
                    step={0.5}
                    value={panOffset}
                    onChange={(e) => {
                      setPanOffset(Number(e.target.value));
                      setIsAutoPlaying(false);
                    }}
                    className="w-24 accent-[#0da6f2] cursor-pointer"
                  />
                </div>
              )}
            </div>
          ) : (
            /* Clean Architectural CAD View */
            <div className="absolute inset-0 bg-[#02132b] flex flex-col justify-between p-6 sm:p-10 transition-all duration-700 ease-out">
              <div className="flex items-center justify-between text-xs text-white z-10 font-bold">
                <span className="text-[#0da6f2] text-sm">
                  {activeUnit.unitNumber} · Space Dimension Plan ({activeUnit.specs.areaSqm} m²)
                </span>
                <span className="bg-white/10 px-2 py-0.5 rounded text-white font-mono">
                  Scale 1:100
                </span>
              </div>

              <div className="relative flex-1 flex items-center justify-center my-4 overflow-hidden">
                <svg viewBox="0 0 800 320" className="w-full h-full max-h-[300px]" role="img">
                  <rect x="50" y="20" width="700" height="260" fill="#041a38" stroke="#0da6f2" strokeWidth="1.5" rx="8" />
                  <rect x="120" y="45" width="560" height="210" fill="#032552" stroke="#38bdf8" strokeWidth="2.5" rx="4" />
                  <line x1="160" y1="255" x2="640" y2="255" stroke="#0da6f2" strokeWidth="6" strokeLinecap="round" />
                  <text x="400" y="280" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="bold">
                    MAIN SHOPPING PROMENADE &amp; WALKWAY ({activeUnit.specs.frontageMeters}m FRONTAGE)
                  </text>
                  <path d="M 370 255 A 30 30 0 0 1 430 255" fill="none" stroke="#38bdf8" strokeWidth="2.5" strokeDasharray="4 4" />
                  <text x="400" y="240" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="bold">
                    CUSTOMER ENTRANCE
                  </text>
                  <text x="400" y="145" textAnchor="middle" fill="#ffffff" fontSize="18" fontWeight="bold">
                    {activeUnit.unitType.toUpperCase()}
                  </text>
                  <text x="400" y="170" textAnchor="middle" fill="#38bdf8" fontSize="14" fontWeight="600">
                    {activeUnit.specs.areaSqm} m² Net Usable Area · Ready for Fit-Out
                  </text>
                </svg>
              </div>
            </div>
          )}

          {/* ── Control HUD Dock (Crisp White Active State) ── */}
          <div className="absolute top-5 left-1/2 -translate-x-1/2 z-30">
            <div className="rounded-full bg-black/75 backdrop-blur-xl border border-white/25 p-1.5 flex items-center gap-1 shadow-2xl">
              {PERSPECTIVES.map((p) => {
                const isActive = perspective === p.id;
                const Icon = p.icon;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => {
                      setPerspective(p.id);
                      setIsAutoPlaying(false);
                    }}
                    className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                      isActive
                        ? "bg-[#0da6f2] text-white shadow-md scale-105"
                        : "text-white/80 hover:text-white hover:bg-white/15"
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{p.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Auto-Play Progress */}
            {isAutoPlaying && (
              <div className="w-full h-1 bg-white/20 rounded-full mt-1.5 overflow-hidden">
                <div
                  className="h-full bg-[#0da6f2] transition-all duration-75"
                  style={{ width: `${progress}%` }}
                />
              </div>
            )}
          </div>

          {/* ── Bottom Overlay: High-Contrast Pure White Text ── */}
          <div className="absolute inset-x-0 bottom-0 z-20 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6 pointer-events-none">
            {/* Left Content Block */}
            <div className="max-w-xl pointer-events-auto">
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500 text-white text-xs font-extrabold shadow-sm">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>{currentInfo.badge}</span>
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/25 text-white text-xs font-bold">
                  <MapPin className="w-3.5 h-3.5 text-[#0da6f2]" />
                  <span>{activeUnit.buildingName} ({activeUnit.floor} Floor)</span>
                </span>
              </div>

              {/* Bold Pure White Headline */}
              <h2 className="font-display text-2xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight drop-shadow-md">
                {currentInfo.title}
              </h2>

              {/* Bright, Readable White Subtitle */}
              <p className="mt-2 text-sm sm:text-base font-medium text-white drop-shadow-sm leading-relaxed max-w-lg">
                {currentInfo.summary}
              </p>
            </div>

            {/* Right Acrylic CTAs */}
            <div className="flex flex-col items-stretch sm:items-end gap-3 pointer-events-auto shrink-0">
              <div className="rounded-2xl bg-black/80 backdrop-blur-xl border border-white/25 p-3.5 flex flex-wrap items-center gap-3 shadow-2xl">
                <div className="px-3.5 py-1 border-r border-white/25 text-left">
                  <span className="text-[11px] text-slate-300 font-bold block uppercase tracking-wider">
                    Rental Rate
                  </span>
                  <span className="font-mono text-sm sm:text-base font-extrabold text-white">
                    {activeUnit.isPoa ? "Price on Application" : `${formatEtb(activeUnit.monthlyRentEtb)} / mo`}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => onApplyLease && onApplyLease(activeUnit)}
                  className="btn-accent inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-extrabold shadow-md cursor-pointer"
                >
                  <FileSignature className="w-4 h-4" />
                  <span>Apply for Lease</span>
                </button>

                <button
                  type="button"
                  onClick={() => onScheduleInspection && onScheduleInspection(activeUnit)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold bg-white/20 hover:bg-white/30 border border-white/30 text-white transition-colors cursor-pointer"
                >
                  <CalendarCheck className="w-4 h-4 text-[#0da6f2]" />
                  <span>Schedule Tour</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* ── Commercial Highlights Footer (Clean, High-Contrast White Cards) ── */}
        <div className="mt-4 grid grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
          <div className="rounded-2xl border border-white/15 bg-white/10 backdrop-blur-md p-4">
            <span className="text-slate-300 text-[11px] font-bold uppercase tracking-wider block">Net Usable Area</span>
            <span className="font-mono text-lg font-extrabold text-white mt-0.5 block">{activeUnit.specs.areaSqm} m²</span>
          </div>

          <div className="rounded-2xl border border-white/15 bg-white/10 backdrop-blur-md p-4">
            <span className="text-slate-300 text-[11px] font-bold uppercase tracking-wider block">Storefront Frontage</span>
            <span className="font-mono text-lg font-extrabold text-white mt-0.5 block">
              {activeUnit.specs.frontageMeters} Meters Glass Line
            </span>
          </div>

          <div className="rounded-2xl border border-white/15 bg-white/10 backdrop-blur-md p-4">
            <span className="text-slate-300 text-[11px] font-bold uppercase tracking-wider block">Customer Footfall</span>
            <span className="font-mono text-lg font-extrabold text-[#0da6f2] mt-0.5 block">
              Primary Promenade
            </span>
          </div>

          <div className="rounded-2xl border border-white/15 bg-white/10 backdrop-blur-md p-4">
            <span className="text-slate-300 text-[11px] font-bold uppercase tracking-wider block">Occupancy Handover</span>
            <span className="font-mono text-lg font-extrabold text-emerald-400 mt-0.5 block">
              Immediate Keys Handover
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}