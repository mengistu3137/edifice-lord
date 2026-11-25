// frontend/src/features/auth/pages/LoginPage.jsx
import React from "react";
import { Link } from "react-router-dom";
import { LoginForm } from "../components/LoginForm.jsx";
import { ArrowLeft } from "lucide-react";
import { BRAND_ASSETS } from "../../landing/data/bakeryData.js";

export function LoginPage() {
	return (
		<div className="w-full max-w-sm mx-auto">
			{/* 
        🪟 Microsoft Edge Static Rim Frame:
        - 1px hairline padding (p-[1px])
        - Gradient flows from brand blue & amber at the top into crisp neutral slate at the bottom
        - Completely static: zero CPU overhead or battery drain
      */}
			<div className="relative rounded-[26px] p-[1.5px] bg-gradient-to-b from-primary-500 via-secondary-400/60 to-slate-200 shadow-2xl">
				{/* Inner Card (Acrylic Surface) */}
				<div className="relative w-full rounded-[24.5px] bg-white/95 p-7 sm:p-8 backdrop-blur-2xl">
					{/* Brand Logo & Title */}
					<div className="text-center space-y-2 pb-6">
						<img
							src={BRAND_ASSETS.logo}
							alt="Beekan Bakery"
							className="h-12 w-auto mx-auto object-contain"
						/>
						<h1 className="text-xl font-black tracking-tight text-text-primary">
							Staff Sign In
						</h1>
					</div>

					{/* Clean Form */}
					<LoginForm />

					{/* Return Navigation */}
					<div className="mt-6 pt-5 border-t border-slate-100 text-center">
						<Link
							to="/"
							className="inline-flex items-center gap-1.5 text-xs font-semibold text-text-secondary hover:text-primary-600 transition-colors"
						>
							<ArrowLeft className="h-3.5 w-3.5" />
							<span>Back</span>
						</Link>
					</div>
				</div>
			</div>
		</div>
	);
}