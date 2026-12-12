import React from "react";
import { Link } from "react-router-dom";
import Logo from "../../../components/common/Logo.jsx";
import { MapPin, Lock } from "lucide-react";

export function LandingFooter() {
	return (
		<footer className="mt-auto border-t border-primary-100/70 bg-surface py-12">
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
				<div className="space-y-3">
					<Logo size="md" showName={true} />
					<p className="text-xs text-text-secondary leading-relaxed">
						Modern Building Management & Commercial Leasing System. Premium
						retail, corporate, and hospitality spaces.
					</p>
				</div>

				<div>
					<h4 className="font-bold text-xs text-[#023270] uppercase tracking-wider mb-3">
						Explore Units
					</h4>
					<ul className="space-y-2 text-xs text-text-secondary">
						<li>
							<a href="#available-units" className="hover:text-[#0da6f2]">
								Flagship Retail
							</a>
						</li>
						<li>
							<a href="#available-units" className="hover:text-[#0da6f2]">
								Executive Office Suites
							</a>
						</li>
						<li>
							<a href="#available-units" className="hover:text-[#0da6f2]">
								Atrium Kiosks
							</a>
						</li>
						<li>
							<a href="#available-units" className="hover:text-[#0da6f2]">
								Culinary & Food Court
							</a>
						</li>
					</ul>
				</div>

				<div>
					<h4 className="font-bold text-xs text-[#023270] uppercase tracking-wider mb-3">
						Location & Contact
					</h4>
					<ul className="space-y-2 text-xs text-text-secondary">
						<li className="flex items-center gap-1.5">
							<MapPin className="w-3.5 h-3.5 text-[#0da6f2] shrink-0" />
							<span>Bole Commercial Corridor, Addis Ababa</span>
						</li>
						<li>
							<span>Phone: +251 911 248 910</span>
						</li>
						<li>
							<span>Email: leasing@edificelord.com</span>
						</li>
					</ul>
				</div>

				<div>
					<h4 className="font-bold text-xs text-[#023270] uppercase tracking-wider mb-3">
						Internal Operations
					</h4>
					<p className="text-xs text-text-secondary mb-3">
						Property managers, facility engineers, and treasury officers:
					</p>
					<Link
						to="/login"
						className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border border-primary-100/80 bg-primary-50/50 text-[#023270] hover:bg-primary-50"
					>
						<Lock className="w-3.5 h-3.5 text-[#0da6f2]" />
						<span>Sign In to Dashboard</span>
					</Link>
				</div>
			</div>

			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 mt-8 border-t border-primary-100/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-text-secondary">
				<p>© {new Date().getFullYear()} EdificeLord. All rights reserved.</p>
				<p className="font-mono text-[11px]">
					Modern Building Management System
				</p>
			</div>
		</footer>
	);
}