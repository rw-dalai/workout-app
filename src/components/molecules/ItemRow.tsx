// Install: npx shadcn@latest add item
import type {ReactNode} from "react";
import {Item, ItemActions, ItemContent, ItemTitle} from "@/components/ui/item";

type ItemRowProps = {
  title: ReactNode,
  lead?: ReactNode,
  badge?: ReactNode,
  detail?: ReactNode,
  actions?: ReactNode,
  children?: ReactNode,
}

/**
 * Der Rahmen für einen Eintrag einer Liste: links der Inhalt, rechts die Aktionen.
 * Typ: Molekül
 * State: Read-only, der Inhalt kommt vom Aufrufer
 * Befüllung: Slot-Props (title, lead davor, badge daneben, detail darunter, actions rechts), children (ganz unten)
 * Atome: Item
 * Zustände: nur Titel · mit Aktionen · mit Detail · mit Text davor · mit Inhalt darunter
 * @example <ItemRow title="Invoice" detail="7 Dec 2026" actions={<Button size="sm">Open</Button>}/>
 */
export function ItemRow({title, lead, badge, detail, actions, children}: ItemRowProps) {
  return (
    <Item variant="outline" className="flex-nowrap gap-4 rounded-xl bg-surface-inset px-4 py-2 has-[button]:pr-2">
      <ItemContent className="gap-0">
        <div className="flex items-center gap-2">
          {lead && <span className="shrink-0 pr-1 text-sm text-muted-foreground">{lead}</span>}
          <ItemTitle className="line-clamp-none text-base leading-6">{title}</ItemTitle>
          {badge}
        </div>
        {detail && <div className="flex h-5 items-center gap-2 text-sm text-muted-foreground">{detail}</div>}
        {children && <div className="pt-2">{children}</div>}
      </ItemContent>

      {actions && <ItemActions>{actions}</ItemActions>}
    </Item>
  )
}
