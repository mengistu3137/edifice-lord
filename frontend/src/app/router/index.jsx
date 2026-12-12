import React from "react";
import { createBrowserRouter } from "react-router-dom";
import { DashboardLayout } from "../layouts/DashboardLayout.jsx";
import { AuthLayout } from "../layouts/AuthLayout.jsx";
import { LandingPage } from "../../features/landing/pages/LandingPage.jsx";
import { LoginPage } from "../../features/auth/pages/LoginPage.jsx";
import { DashboardPage } from "../../features/dashboard/pages/DashboardPage.jsx";

export const router = createBrowserRouter([
	// 1. PUBLIC LANDING PAGE (Visitors see available rooms for rent immediately, NO sidebar)
	{
		path: "/",
		element: <LandingPage />,
	},

	// 2. AUTHENTICATION (Sign In Portal)
	{
		path: "/login",
		element: <AuthLayout />,
		children: [{ path: "", element: <LoginPage /> }],
	},

	// 3. INTERNAL STAFF OPERATIONS (Protected behind DashboardLayout with Sidebar)
	{
		element: <DashboardLayout />,
		children: [
			{ path: "/dashboard", element: <DashboardPage /> },
			{ path: "/showcase", element: <DashboardPage /> },
			{ path: "/registry", element: <DashboardPage /> },
			{ path: "/vacancies", element: <DashboardPage /> },
			{ path: "/fitouts", element: <DashboardPage /> },
			{ path: "/leases", element: <DashboardPage /> },
		],
	},

	// 4. 404 NOT FOUND
	{
		path: "*",
		element: (
			<div className="min-h-screen flex items-center justify-center bg-background p-4 text-center">
				<div className="bg-surface rounded-2xl border border-primary-100/70 p-8 max-w-sm space-y-3 shadow-soft">
					<h2 className="text-lg font-bold text-[#023270]">
						404 - Page Not Found
					</h2>
					<p className="text-xs text-text-secondary">
						The requested page does not exist.
					</p>
					<a
						href="/"
						className="btn-brand inline-block text-xs py-2 px-4 rounded-xl"
					>
						Go to Home
					</a>
				</div>
			</div>
		),
	},
]);