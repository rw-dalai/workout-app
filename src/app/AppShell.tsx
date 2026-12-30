import {NavLink, Outlet} from "react-router";
import {Toaster} from "@/components/ui/sonner";

export function AppShell() {
  return (
    <>
      <header className="flex items-center justify-between p-4">
        <h1 className="text-2xl font-bold">Workout App</h1>
        <nav className="flex gap-4">
          {/* ROUTE: NavLink ruft die Funktion mit isActive auf, der aktive Link wird fett */}
          <NavLink to="/" className={({isActive}) => isActive ? "font-bold" : ""}>Workouts</NavLink>
          <NavLink to="/profile" className={({isActive}) => isActive ? "font-bold" : ""}>Profile</NavLink>
        </nav>
      </header>

      <main className="p-4">
        {/* ROUTE: Outlet zeigt die Page, deren Route zur URL passt */}
        <Outlet/>
      </main>

      {/* TOAST: steht einmal in der Shell, toast() aus jeder Datei zeigt seine Meldung hier, richColors: Erfolg grün, Fehler rot */}
      <Toaster richColors/>
    </>
  )
}
