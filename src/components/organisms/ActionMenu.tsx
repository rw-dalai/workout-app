// Install: npx shadcn@latest add dropdown-menu
import type {ReactNode} from "react";
import type {LucideIcon} from "lucide-react";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

type ActionMenuProps = {
  trigger: ReactNode,
  title: string,
  detail?: string,
  items: {label: string, icon: LucideIcon, onSelect: () => void, variant?: "default" | "destructive"}[],
}

/**
 * Ein Menü, das an einem Button aufklappt, zum Beispiel am Avatar im Kopf.
 * Typ: Organismus
 * State: Uncontrolled, offen oder zu hält das DropdownMenu selbst
 * Befüllung: Slot-Prop (trigger), Daten-Props (title, detail, items), Callback je Eintrag (onSelect)
 * Atome: DropdownMenu
 * Zustände: offen · offen ohne Detail
 * @example
 * <ActionMenu trigger={<Button>Menu</Button>} title="Alex Berger"
 *   items={[{label: "Log out", icon: LogOutIcon, onSelect: handleLogout}]}/>
 */
export function ActionMenu({trigger, title, detail, items}: ActionMenuProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>{trigger}</DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuLabel>
          <p className="truncate text-sm text-foreground">{title}</p>
          {detail && <p className="truncate font-normal">{detail}</p>}
        </DropdownMenuLabel>
        <DropdownMenuSeparator/>

        {items.map(item =>
          <DropdownMenuItem key={item.label} variant={item.variant} onSelect={item.onSelect}>
            <item.icon/>
            {item.label}
          </DropdownMenuItem>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
