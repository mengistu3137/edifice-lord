import React from "react";

/**
 * tone="dark"  → for light backgrounds (default, unchanged look)
 * tone="light" → for dark / navy backgrounds such as the public header
 */
export default function Logo({
	size = "md",
	showName = true,
	tone = "dark",
	className = "",
}) {
	const iconSizes = {
		sm: "w-7 h-7",
		md: "w-9 h-9",
		lg: "w-12 h-12",
	};

	const isLight = tone === "light";

	return (
		<div className={`flex items-center gap-2.5 ${className}`}>
			<div
				className={`${iconSizes[size]} rounded-xl flex items-center justify-center shrink-0 shadow-soft`}
				style={{
					background: "linear-gradient(135deg, #023270 0%, #0da6f2 100%)",
				}}
			>
				<svg
					viewBox="0 0 32 32"
					fill="none"
					xmlns="http://www.w3.org/2000/svg"
					className="w-5 h-5 text-white"
					aria-hidden="true"
				>
					<path
						d="M16 4L18.5 7.5L22 6L20.5 10.5H11.5L10 6L13.5 7.5L16 4Z"
						fill="currentColor"
					/>
					<path
						d="M12 11.5H20V26H12V11.5Z"
						stroke="currentColor"
						strokeWidth="1.6"
						strokeLinejoin="round"
					/>
					<path
						d="M15 14H17M15 17H17M15 20H17M15 23H17"
						stroke="currentColor"
						strokeWidth="1.4"
						strokeLinecap="round"
					/>
					<path
						d="M6 21C9 15 23 11 26 18"
						stroke="#ffffff"
						strokeWidth="1.6"
						strokeLinecap="round"
					/>
				</svg>
			</div>

			{showName && (
				<div className="flex flex-col min-w-0">
					<span
						className="font-display font-extrabold tracking-tight leading-none text-base"
						style={{ color: isLight ? "#ffffff" : "#023270" }}
					>
						Edifice<span style={{ color: "#0da6f2" }}>Lord</span>
					</span>
					<span
						className={`text-[9px] font-bold tracking-widest uppercase mt-0.5 ${
							isLight ? "text-slate-300" : "text-slate-500"
						}`}
					>
						Building Management
					</span>
				</div>
			)}
		</div>
	);
}
