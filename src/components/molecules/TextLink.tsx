// Install: npx shadcn@latest add button
import type {ReactElement} from "react";
import {Button} from "@/components/ui/button";

type TextLinkProps = {
  children: ReactElement,
}

/**
 * Ein Verweis im Text oder unter einer Meldung, in der Akzentfarbe.
 * Typ: Molekül
 * State: Read-only, wohin es geht, weiß das Element im Inneren
 * Befüllung: children, genau ein Link Element (ein a oder der Link des Routers)
 * Atome: Button
 * Zustände: allein · im Satz
 * @example <TextLink><Link to="/">Back to the start</Link></TextLink>
 */
export function TextLink({children}: TextLinkProps) {
  return <Button variant="link" asChild className="h-auto border-0 p-0 font-normal text-primary-text">{children}</Button>
}
