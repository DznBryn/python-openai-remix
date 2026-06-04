import { NavLink, Outlet } from "react-router";

export default function DashboardLayout() {
	return (
		<main style={{ padding: "24px" }}>
			<h1>Air Quality Dashboard</h1>
			<nav style={{ display: "flex", gap: "16px", marginBottom: "24px" }}>
				<NavLink to="/dashboard">Overview</NavLink>
				<NavLink to="/dashboard/locations">Location</NavLink>
				<NavLink to="/dashboard/compare">Compare</NavLink>
				<NavLink to="/dashboard/favorites">Favorites</NavLink>
			</nav>
			<Outlet />
		</main>
	)
}