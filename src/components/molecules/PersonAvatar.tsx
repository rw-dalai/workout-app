// Install: npx shadcn@latest add avatar
import {Avatar, AvatarFallback, AvatarImage} from "@/components/ui/avatar";
import {cn} from "@/lib/utils";

const MAX_INITIALS = 2;

type PersonAvatarProps = {
  name: string,
  imageUrl?: string,
  size?: "sm" | "lg",
}

/**
 * Das runde Bild einer Person, ohne Bild zeigt es ihre Initialen.
 * Typ: Molekül
 * State: Read-only, ob das Bild geladen ist, weiß der Avatar
 * Befüllung: Daten-Props (name, imageUrl, size)
 * Atome: Avatar
 * Zustände: Initialen · groß · mit Bild
 * @example <PersonAvatar name="Alex Berger"/>
 */
export function PersonAvatar({name, imageUrl, size = "sm"}: PersonAvatarProps) {
  const initials = name.split(" ").filter(part => part !== "").slice(0, MAX_INITIALS).map(part => part[0].toUpperCase()).join("");
  const isLarge = size === "lg";

  return (
    <Avatar className={isLarge ? "size-20" : "ring-1 ring-primary-border"}>
      {imageUrl && <AvatarImage src={imageUrl} alt={name}/>}
      <AvatarFallback className={cn("bg-primary-subtle font-semibold text-primary-text", isLarge && "text-2xl")}>
        {initials}
      </AvatarFallback>
    </Avatar>
  )
}
