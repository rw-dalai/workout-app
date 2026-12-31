// Install: npx shadcn@latest add badge
import {Badge} from "@/components/ui/badge";
import {cn} from "@/lib/utils";

const toneClassNames = {
  neutral: "border-input bg-muted text-label-foreground",
  success: "border-primary-border bg-primary-subtle text-primary-text",
  warning: "border-warning-border bg-warning-subtle text-warning",
  danger: "border-destructive-border bg-destructive-subtle text-destructive",
};

type StatusBadgeProps = {
  label: string,
  tone?: keyof typeof toneClassNames,
}

/**
 * Eine kleine Marke, deren Farbe sagt, wie wichtig oder wie weit etwas ist.
 * Typ: Molekül
 * State: Read-only, den Ton bestimmt der Aufrufer
 * Befüllung: Daten-Props (label, tone)
 * Atome: Badge
 * Zustände: neutral · success · warning · danger
 * @example <StatusBadge label="Done" tone="success"/>
 */
export function StatusBadge({label, tone = "neutral"}: StatusBadgeProps) {
  return <Badge variant="outline" className={cn("h-5.5", toneClassNames[tone])}>{label}</Badge>
}
