import type {ReactNode} from "react";
import type {LucideIcon} from "lucide-react";

type TopNavProps = {
  icon: LucideIcon,
  title: string,
  actions?: ReactNode,
}

/**
 * Der Kopf jeder Seite: Logo und Titel links, Aktionen rechts, am Handy und am Desktop gleich.
 * Typ: Organismus
 * State: Read-only, wer angemeldet ist, weiß der Aufrufer
 * Befüllung: Daten-Props (icon, title), Slot-Prop (actions, zum Beispiel ein Button oder ein Avatar)
 * Atome: Icon (lucide)
 * Zustände: abgemeldet (Button) · angemeldet (Avatar) · Handy
 * @example <TopNav icon={BoxIcon} title="My App" actions={<Button size="sm">Log in</Button>}/>
 */
export function TopNav({icon: Icon, title, actions}: TopNavProps) {
  return (
    <header className="sticky top-0 z-10 flex h-14 items-center gap-3 border-b bg-bar-top px-4 backdrop-blur-sm md:px-6">
      <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary-subtle text-primary-text shadow-glow-sm">
        <Icon className="size-5"/>
      </span>
      <span className="truncate font-bold tracking-tight">{title}</span>
      {actions && <div className="ml-auto flex shrink-0 items-center gap-3">{actions}</div>}
    </header>
  )
}
