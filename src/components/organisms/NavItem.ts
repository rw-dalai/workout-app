import type {LucideIcon} from "lucide-react";

// Ein Eintrag der Navigation: SideNav und BottomNav bekommen dieselbe Liste
export type NavItem = {
  to: string,
  label: string,
  icon: LucideIcon,
}
