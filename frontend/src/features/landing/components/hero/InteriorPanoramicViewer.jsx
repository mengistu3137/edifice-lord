// frontend/src/features/landing/components/hero/InteriorPanoramicViewer.jsx
import React, { useState } from "react";
import { MoveHorizontal } from "lucide-react";
import { ResilientImage } from "../../../../components/common/ResilientImage.jsx";

export function InteriorPanoramicViewer({ imageSrc, unitNumber }) {
	const [panOffset, setPanOffset] = useState(0);
	const [isDragging, setIsDragging] = useState(false);
	const [dragStartX, setDragStartX] = useState(0);

	const handlePointerDown = (e) => {
		setIsDragging(true);
		setDragStartX(e.clientX);
	};

	const handlePointerMove = (e) => {
		if (!isDragging) return;
		const delta = (e.clientX - dragStartX) * 0.08;
		setDragStartX(e.clientX);
		setPanOffset((prev) => Math.max(-14, Math.min(14, prev + delta)));
	};

	const handlePointerUp = () => setIsDragging(false);

	return (
		<div
			onPointerDown={handlePointerDown}
			onPointerMove={handlePointerMove}
			onPointerUp={handlePointerUp}
			onPointerLeave={handlePointerUp}
			className="absolute inset-0 overflow-hidden cursor-grab active:cursor-grabbing select-none"
		>
			<div
				style={{
					transform: `scale(1.15) translate3d(${panOffset}%, 0, 0)`,
				}}
				className="h-full w-full transition-transform duration-150 ease-out"
			>
				<ResilientImage
					src={imageSrc}
					alt={`${unitNumber} Interior Panoramic 360`}
					fallbackTitle={`${unitNumber} Interior 360`}
					className="h-full w-full object-cover"
				/>
			</div>

			{/* Bottom protective gradient */}
			<div className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/35 to-transparent pointer-events-none" />

			{/* Floating 360 Pan Indicator */}
			<div className="absolute top-5 right-5 z-20 rounded-2xl bg-slate-950/80 backdrop-blur-md px-3.5 py-2 flex items-center gap-3 border border-white/20">
				<MoveHorizontal className="w-4 h-4 text-[#0da6f2] shrink-0" />
				<div className="flex flex-col gap-1">
					<div className="flex items-center justify-between gap-3 text-[11px] text-slate-300">
						<span>Interior Pan</span>
						<span className="font-mono tabular-nums text-white">
							{Math.round(panOffset * 6)}°
						</span>
					</div>
					<input
						type="range"
						min={-14}
						max={14}
						step={0.5}
						value={panOffset}
						onChange={(e) => setPanOffset(Number(e.target.value))}
						className="w-28 accent-[#0da6f2] cursor-pointer"
					/>
				</div>
			</div>
		</div>
	);
}