import {NavLink} from "react-router";
import type {NavItem} from "@/components/organisms/NavItem";
import {cn} from "@/lib/utils";

type BottomNavProps = {
  links: NavItem[],
}

/**
 * Die Navigation am Handy: eine Leiste am unteren Rand, ab 768 px unsichtbar.
 * Typ: Organismus
 * State: Read-only, welche Seite aktiv ist, weiß der NavLink aus der URL
 * Befüllung: Daten-Props (links, höchstens fünf)
 * Atome: NavLink (react-router), Icons (lucide)
 * Zustände: aktiver Eintrag in der Akzentfarbe · kein Eintrag aktiv
 * @example <BottomNav links={[{to: "/", label: "Home", icon: HouseIcon}]}/>
 */
export function BottomNav({links}: BottomNavProps) {
  return (
    <nav aria-label="Main" className="fixed inset-x-0 bottom-0 z-10 border-t bg-bar-bottom backdrop-blur-sm md:hidden">
      <ul className="flex h-16">
        {links.map(link =>
          <li key={link.to} className="flex-1">
            <NavLink
              to={link.to}
              className={({isActive}) => cn(
                "flex h-full flex-col items-center justify-center gap-1 text-xs font-medium outline-none focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset",
                isActive ? "text-primary-text [&_svg]:drop-shadow-glow-icon" : "text-muted-foreground",
              )}>
              <link.icon className="size-6"/>
              {link.label}
            </NavLink>
          </li>
        )}
      </ul>
    </nav>
  )
}
