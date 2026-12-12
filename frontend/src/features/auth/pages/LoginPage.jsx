import React from "react";
import { LoginForm } from "../components/LoginForm.jsx";
import Logo from "../../../components/common/Logo.jsx";
import { ShieldCheck, Building2, KeyRound } from "lucide-react";

export function LoginPage() {
	return (
		<div className="min-h-screen w-full flex flex-col justify-center items-center p-4 bg-background antialiased relative overflow-hidden">
			{/* Background Accent Gradients */}
			<div className="absolute -top-40 -left-40 w-96 h-96 bg-[#0da6f2]/10 rounded-full blur-3xl pointer-events-none" />
			<div className="absolute -bottom-40 -right-40 w-96 h-96 bg-[#023270]/10 rounded-full blur-3xl pointer-events-none" />

			<div className="w-full max-w-md space-y-6 relative z-10">
				{/* Brand Header */}
				<div className="flex flex-col items-center text-center space-y-2">
					<Logo size="lg" showName={true} />
					<h1 className="text-xl sm:text-2xl font-extrabold text-[#023270] tracking-tight mt-3">
						Property Portal Sign In
					</h1>
					<p className="text-xs text-text-secondary max-w-xs">
						Access unit registers, lease compliance, fit-out CapEx tracking, and
						spatial operations.
					</p>
				</div>

				{/* Login Card */}
				<div className="bg-surface rounded-2xl border border-primary-100/70 p-6 sm:p-8 shadow-soft-xl">
					<LoginForm />
				</div>

				{/* Feature Badges Footer */}
				<div className="grid grid-cols-3 gap-2 pt-2 text-center">
					<div className="flex flex-col items-center gap-1 p-2 rounded-xl bg-primary-50/50 border border-primary-100/60">
						<Building2 className="w-4 h-4 text-[#023270]" />
						<span className="text-[10px] font-bold text-text-secondary">
							10K Units
						</span>
					</div>
					<div className="flex flex-col items-center gap-1 p-2 rounded-xl bg-primary-50/50 border border-primary-100/60">
						<KeyRound className="w-4 h-4 text-[#0da6f2]" />
						<span className="text-[10px] font-bold text-text-secondary">
							Leasing
						</span>
					</div>
					<div className="flex flex-col items-center gap-1 p-2 rounded-xl bg-primary-50/50 border border-primary-100/60">
						<ShieldCheck className="w-4 h-4 text-emerald-600" />
						<span className="text-[10px] font-bold text-text-secondary">
							Treasury
						</span>
					</div>
				</div>
			</div>
		</div>
	);
}