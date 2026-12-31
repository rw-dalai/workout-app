// Install: npx shadcn@latest add button
import type {LucideIcon} from "lucide-react";
import {Button} from "@/components/ui/button";
import {cn} from "@/lib/utils";

type IconButtonProps = Omit<React.ComponentProps<typeof Button>, "variant" | "size" | "asChild" | "children"> & {
  icon: LucideIcon,
  label: string,
  tone?: "default" | "danger",
  size?: "default" | "sm",
}

/**
 * Ein Button nur mit Icon, der Text dazu ist für Screenreader da.
 * Typ: Molekül
 * State: Read-only, er meldet nur den Klick
 * Befüllung: Daten-Props (icon, label, tone, size), Callback-Prop (onClick), jede weitere Prop geht an den Button
 * Atome: Button, Icon (lucide)
 * Zustände: normal · danger (Löschen) · klein · gesperrt
 * @example <IconButton icon={Trash2Icon} label="Delete entry" tone="danger" onClick={handleDelete}/>
 */
export function IconButton({icon: Icon, label, tone = "default", size = "default", className, ...buttonProps}: IconButtonProps) {
  return (
    <Button
      type="button"
      variant="ghost"
      size={size === "sm" ? "icon" : "icon-lg"}
      aria-label={label}
      className={cn(
        tone === "danger" && "text-destructive-icon hover:bg-destructive-subtle hover:text-destructive dark:hover:bg-destructive-subtle",
        className,
      )}
      {...buttonProps}>
      <Icon className={size === "sm" ? "size-4" : "size-5"}/>
    </Button>
  )
}
