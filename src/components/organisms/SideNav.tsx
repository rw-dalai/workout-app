import {NavLink} from "react-router";
import type {NavItem} from "@/components/organisms/NavItem";
import {cn} from "@/lib/utils";

type SideNavProps = {
  links: NavItem[],
}

/**
 * Die Navigation am Desktop: eine Spalte links, immer offen, unter 768 px unsichtbar.
 * Typ: Organismus
 * State: Read-only, welche Seite aktiv ist, weiß der NavLink aus der URL
 * Befüllung: Daten-Props (links)
 * Atome: NavLink (react-router), Icons (lucide)
 * Zustände: aktiver Eintrag in der Akzentfarbe · kein Eintrag aktiv
 * @example <SideNav links={[{to: "/", label: "Home", icon: HouseIcon}]}/>
 */
export function SideNav({links}: SideNavProps) {
  return (
    <nav aria-label="Main" className="hidden w-56 shrink-0 border-r p-3 md:block">
      <ul className="flex flex-col gap-1">
        {links.map(link =>
          <li key={link.to}>
            <NavLink
              to={link.to}
              className={({isActive}) => cn(
                "flex h-11 items-center gap-3 rounded-lg px-3 outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                isActive
                  ? "bg-primary-subtle font-medium text-primary-text ring-1 ring-primary-border"
                  : "text-label-foreground hover:bg-muted/50",
              )}>
              <link.icon className="size-5"/>
              {link.label}
            </NavLink>
          </li>
        )}
      </ul>
    </nav>
  )
}
