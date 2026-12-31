// Install: npx shadcn@latest add avatar
import {PersonAvatar} from "@/components/molecules/PersonAvatar";

type PersonRowProps = {
  name: string,
  detail: string,
  imageUrl?: string,
}

/**
 * Eine Person als Zeile: Avatar, Name und darunter ein Detail wie die Email.
 * Typ: Molekül
 * State: Read-only, die Daten kommen vom Aufrufer
 * Befüllung: Daten-Props (name, detail, imageUrl)
 * Atome: PersonAvatar
 * Zustände: Initialen · mit Bild
 * @example <PersonRow name="Alex Berger" detail="alex@example.com"/>
 */
export function PersonRow({name, detail, imageUrl}: PersonRowProps) {
  return (
    <div className="flex items-center gap-4">
      <PersonAvatar name={name} imageUrl={imageUrl} size="lg"/>
      <div className="min-w-0">
        <p className="truncate text-xl font-bold tracking-tight">{name}</p>
        <p className="truncate text-sm text-muted-foreground">{detail}</p>
      </div>
    </div>
  )
}
