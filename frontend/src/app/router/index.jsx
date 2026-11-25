import { createBrowserRouter, Navigate } from "react-router-dom";
import { ProtectedRoute } from "./ProtectedRoute.jsx";
import { RoleRoute } from "./RoleRoute.jsx";
import { DashboardLayout } from "../layouts/DashboardLayout.jsx";
import { AuthLayout } from "../layouts/AuthLayout.jsx";
import { LoginPage } from "../../features/auth/pages/LoginPage.jsx";
import { UnauthorizedPage } from "../../features/auth/pages/UnauthorizedPage.jsx";
import { DashboardPage } from "../../features/dashboard/pages/DashboardPage.jsx";
import { CategoriesPage } from "../../features/categories/pages/CategoriesPage.jsx";
import { BranchesPage } from "../../features/branches/pages/BranchesPage.jsx";
import { FactoriesPage } from "../../features/factories/pages/FactoriesPage.jsx";
import { ProductsPage } from "../../features/products/pages/ProductsPage.jsx";
import { ProductionPage } from "../../features/production/pages/ProductionPage.jsx";
import { DistributionsPage } from "../../features/distributions/pages/DistributionsPage.jsx";
import { ReceivingPage } from "../../features/receiving/pages/ReceivingPage.jsx";
import { BranchInventoryPage } from "../../features/inventory/pages/BranchInventoryPage.jsx";
import { DailyClosingPage } from "../../features/daily-closing/pages/DailyClosingPage.jsx";
import { ReportsPage } from "../../features/reports/pages/ReportsPage.jsx";
import { UsersPage } from "../../features/users/pages/UsersPage.jsx";
import { ProfilePage } from "../../features/profile/pages/ProfilePage.jsx";

// Payroll Pages
import { PayrollRunsPage } from "../../features/payroll/pages/PayrollRunsPage.jsx";
import { PayrollRunDetailPage } from "../../features/payroll/pages/PayrollRunDetailPage.jsx";
import { PayrollEmployeesPage } from "../../features/payroll/pages/PayrollEmployeesPage.jsx";
import { PayrollChangesPage } from "../../features/payroll/pages/PayrollChangesPage.jsx";
import { PayrollSettingsPage } from "../../features/payroll/pages/PayrollSettingsPage.jsx";

import { ROLES } from "../../lib/constants.js";
import { LandingPage } from "../../features/landing/pages/LandingPage.jsx";

export const router = createBrowserRouter([
	// Public Authentication Routes
	{
		path: "/",
		element: <LandingPage />,
	},

	{
		element: <AuthLayout />,
		children: [
			{
				path: "/login",
				element: <LoginPage />,
			},
		],
	},

	// Authenticated Protected Routes
	{
		element: <ProtectedRoute />,
		children: [
			{
				element: <DashboardLayout />,
				children: [
					{
						path: "/",
						element: <Navigate to="/dashboard" replace />,
					},
					{
						path: "/dashboard",
						element: <DashboardPage />,
					},
					{
						path: "/profile",
						element: <ProfilePage />,
					},
					{
						path: "/unauthorized",
						element: <UnauthorizedPage />,
					},

					// Factory Management Scoped Routes
					{
						element: (
							<RoleRoute
								allowedRoles={[ROLES.SUPER_ADMIN, ROLES.FACTORY_MANAGER]}
							/>
						),
						children: [
							{
								path: "/production",
								element: <ProductionPage />,
							},
						],
					},

					// Super Admin Only Master Data, Factories, Users & Payroll Routes
					{
						element: <RoleRoute allowedRoles={[ROLES.SUPER_ADMIN]} />,
						children: [
							// Payroll Suite
							{
								path: "/payroll",
								element: <Navigate to="/payroll/runs" replace />,
							},
							{
								path: "/payroll/runs",
								element: <PayrollRunsPage />,
							},
							{
								path: "/payroll/runs/:periodId",
								element: <PayrollRunDetailPage />,
							},
							{
								path: "/payroll/employees",
								element: <PayrollEmployeesPage />,
							},
							{
								path: "/payroll/changes",
								element: <PayrollChangesPage />,
							},
							{
								path: "/payroll/settings",
								element: <PayrollSettingsPage />,
							},

							// Master Data & Configuration
							{
								path: "/products",
								element: <ProductsPage />,
							},
							{
								path: "/categories",
								element: <CategoriesPage />,
							},
							{
								path: "/branches",
								element: <BranchesPage />,
							},
							{
								path: "/factories",
								element: <FactoriesPage />,
							},
							{
								path: "/users",
								element: <UsersPage />,
							},
							{
								path: "/settings",
								element: <Navigate to="/profile" replace />,
							},
						],
					},

					// Logistics Dispatch Routes (Factory Managers & Super Admins ONLY)
					{
						element: (
							<RoleRoute
								allowedRoles={[ROLES.SUPER_ADMIN, ROLES.FACTORY_MANAGER]}
							/>
						),
						children: [
							{
								path: "/distributions",
								element: <DistributionsPage />,
							},
						],
					},

					// Common Operations Routes (Branch Managers, Supervisors & Admins)
					{
						element: (
							<RoleRoute
								allowedRoles={[
									ROLES.SUPER_ADMIN,
									ROLES.BRANCH_MANAGER,
									ROLES.BRANCH_SUPERVISOR,
								]}
							/>
						),
						children: [
							{
								path: "/receiving",
								element: <ReceivingPage />,
							},
							{
								path: "/inventory",
								element: <BranchInventoryPage />,
							},
							{
								path: "/daily-closing",
								element: <DailyClosingPage />,
							},
						],
					},

					// Analytics (Super Admin & Factory Manager)
					{
						element: (
							<RoleRoute
								allowedRoles={[ROLES.SUPER_ADMIN, ROLES.FACTORY_MANAGER]}
							/>
						),
						children: [
							{
								path: "/reports",
								element: <ReportsPage />,
							},
						],
					},
				],
			},
		],
	},
	{
		path: "*",
		element: (
			<div className="min-h-screen flex items-center justify-center bg-background p-4 text-center">
				<div className="bg-surface rounded-2xl border border-primary-100/60 p-8 max-w-sm space-y-2">
					<h2 className="text-lg font-bold text-text-primary">
						404 - Page Not Found
					</h2>
				</div>
			</div>
		),
	},
]);
