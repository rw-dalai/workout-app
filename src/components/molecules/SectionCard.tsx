// Install: npx shadcn@latest add card
import type {ReactNode} from "react";
import {Card, CardAction, CardContent, CardHeader, CardTitle} from "@/components/ui/card";

type SectionCardProps = {
  title: string,
  action?: ReactNode,
  children: ReactNode,
}

/**
 * Ein gerahmter Abschnitt einer Seite mit Titel und freiem Inhalt.
 * Typ: Molekül
 * State: Read-only, der Inhalt kommt vom Aufrufer
 * Befüllung: Daten-Prop (title), Slot-Prop (action, rechts neben dem Titel), children
 * Atome: Card
 * Zustände: nur Titel · mit Aktion
 * @example <SectionCard title="Settings" action={<Button size="sm">Edit</Button>}>Content</SectionCard>
 */
export function SectionCard({title, action, children}: SectionCardProps) {
  return (
    <Card className="gap-4 rounded-2xl border shadow-card ring-0 md:[--card-spacing:--spacing(5)]">
      <CardHeader className="min-h-7 content-center items-center">
        <CardTitle className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
          <h2>{title}</h2>
        </CardTitle>
        {action && <CardAction className="row-span-1 self-center">{action}</CardAction>}
      </CardHeader>

      <CardContent>{children}</CardContent>
    </Card>
  )
}
