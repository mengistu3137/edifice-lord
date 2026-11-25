// frontend/src/app/layouts/AuthLayout.jsx
import React from "react";
import { Outlet } from "react-router-dom";

export function AuthLayout() {
	return (
		<div className="relative min-h-screen w-full flex items-center justify-center p-4 bg-[#F8FAFC] overflow-hidden select-none">
			{/* 🌟 Soft Ambient Fluent Lighting */}
			<div
				aria-hidden="true"
				className="pointer-events-none absolute -top-40 -left-40 h-[500px] w-[500px] rounded-full bg-gradient-to-br from-primary-400/20 via-secondary-400/15 to-transparent blur-3xl"
			/>
			<div
				aria-hidden="true"
				className="pointer-events-none absolute -bottom-40 -right-40 h-[500px] w-[500px] rounded-full bg-gradient-to-tl from-secondary-500/20 via-primary-500/10 to-transparent blur-3xl"
			/>

			{/* Centered Modal Container */}
			<div className="relative z-10 w-full flex justify-center">
				<Outlet />
			</div>
		</div>
	);
}