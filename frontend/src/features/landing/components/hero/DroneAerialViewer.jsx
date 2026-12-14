// frontend/src/features/landing/components/hero/DroneAerialViewer.jsx
import React, { useRef, useState } from "react";
import { Video, Volume2, VolumeX, Eye } from "lucide-react";
import { DRONE_MEDIA } from "../../../../utils/media.js";

export function DroneAerialViewer({ activeUnit }) {
	const videoRef = useRef(null);
	const [isMuted, setIsMuted] = useState(true);

	const toggleSound = () => {
		if (videoRef.current) {
			videoRef.current.muted = !isMuted;
			setIsMuted(!isMuted);
		}
	};

	return (
		<div className="absolute inset-0 overflow-hidden bg-slate-950">
			{/* 4K Drone Background Video Loop */}
			<video
				ref={videoRef}
				autoPlay
				loop
				muted={isMuted}
				playsInline
				poster={DRONE_MEDIA.posterImage}
				className="w-full h-full object-cover scale-105"
			>
				<source src={DRONE_MEDIA.aerialDroneVideo} type="video/mp4" />
				Your browser does not support HTML5 video.
			</video>

			{/* Protective Dark Gradient Overlays */}
			<div className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/30 to-slate-950/20 pointer-events-none" />

			{/* Drone Flight Telemetry HUD (OVID Style) */}
			<div className="absolute top-5 left-5 z-20 flex flex-wrap items-center gap-2">
				<span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-600/90 text-white text-[10px] font-mono font-black uppercase tracking-widest shadow-soft animate-pulse">
					<span className="w-1.5 h-1.5 rounded-full bg-white" />
					<span>Live 4K Drone Stream</span>
				</span>

				<span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-950/75 backdrop-blur-md border border-white/20 text-white text-[10px] font-mono font-bold">
					<Eye className="w-3 h-3 text-[#0da6f2]" />
					<span>Elevation: 120m AGL · Bole Orbit</span>
				</span>
			</div>

			{/* Sound Toggle Button */}
			<button
				type="button"
				onClick={toggleSound}
				className="absolute top-5 right-5 z-20 p-2.5 rounded-xl bg-slate-950/80 backdrop-blur-md border border-white/20 text-white hover:bg-white/20 transition-all cursor-pointer"
				title={isMuted ? "Unmute Aerial Audio" : "Mute Audio"}
			>
				{isMuted ? (
					<VolumeX className="w-4 h-4 text-slate-300" />
				) : (
					<Volume2 className="w-4 h-4 text-[#0da6f2]" />
				)}
			</button>

			{/* Architectural Crosshair / Compass Grid Indicator */}
			<div className="absolute inset-0 pointer-events-none flex items-center justify-center opacity-15">
				<div className="w-64 h-64 border border-dashed border-[#0da6f2] rounded-full flex items-center justify-center">
					<div className="w-32 h-32 border border-[#0da6f2] rounded-full" />
				</div>
			</div>
		</div>
	);
}