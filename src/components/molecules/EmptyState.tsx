// Install: npx shadcn@latest add empty
import type {ReactNode} from "react";
import {Empty, EmptyContent, EmptyHeader, EmptyTitle} from "@/components/ui/empty";
import {cn} from "@/lib/utils";

type EmptyStateProps = {
  message: string,
  action?: ReactNode,
  variant?: "hint" | "page",
}

/**
 * Steht dort, wo es nichts zu zeigen gibt, und sagt warum.
 * Typ: Molekül
 * State: Read-only, ob etwas fehlt, entscheidet der Aufrufer
 * Befüllung: Daten-Props (message, variant), Slot-Prop (action, ein Weg zurück oder weiter)
 * Atome: Empty
 * Zustände: leise in einer Liste (hint) · als Inhalt einer Seite (page) · mit Weg zurück
 * @example <EmptyState message="No results"/>
 */
export function EmptyState({message, action, variant = "hint"}: EmptyStateProps) {
  return (
    <Empty className="flex-none items-start gap-4 p-0 text-left">
      <EmptyHeader className="max-w-none items-start">
        <EmptyTitle className={cn("font-normal tracking-normal", variant === "page" ? "text-base" : "text-subtle-foreground")}>
          {message}
        </EmptyTitle>
      </EmptyHeader>
      {action && <EmptyContent className="max-w-none items-start">{action}</EmptyContent>}
    </Empty>
  )
}
