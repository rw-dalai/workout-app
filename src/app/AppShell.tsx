import {NavLink, Outlet} from "react-router";

export function AppShell() {
  return (
    <>
      <header>
        <h1>Workout App</h1>
        <nav>
          <NavLink to="/">Workouts</NavLink>
          <NavLink to="/profile">Profile</NavLink>
        </nav>
      </header>

      <main>
        {/* ROUTE: Outlet zeigt die Page, deren Route zur URL passt */}
        <Outlet/>
      </main>
    </>
  )
}
