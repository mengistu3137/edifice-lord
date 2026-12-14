import React, { useState } from "react";
import { Building2 } from "lucide-react";

export function ResilientImage({
	src,
	alt = "",
	fallbackTitle = "Edifice Space",
	className = "",
	loading = "lazy",
}) {
	const [erroredSrc, setErroredSrc] = useState(null);
	const hasError = erroredSrc === src;

	if (hasError || !src) {
		return (
			<div
				className={`flex flex-col items-center justify-center p-6 bg-slate-900 text-slate-400 text-center select-none ${className}`}
			>
				<Building2 className="w-8 h-8 text-[#0da6f2]/60 mb-2 animate-pulse" />
				<span className="text-xs font-semibold text-slate-300 font-mono">
					{fallbackTitle}
				</span>
				<span className="text-[10px] text-slate-500 mt-0.5">
					EdificeLord Architectural Render
				</span>
			</div>
		);
	}

	return (
		<img
			src={src}
			alt={alt}
			onError={() => setErroredSrc(src)}
			className={className}
			loading={loading}
		/>
	);
}