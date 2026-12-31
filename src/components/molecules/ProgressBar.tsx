// Install: npx shadcn@latest add progress
import {Progress} from "@/components/ui/progress";

type ProgressBarProps = {
  value: number,
  label: string,
  size?: "sm" | "md",
}

/**
 * Ein Balken mit der Prozentzahl daneben, zeigt wie viel schon geschafft ist.
 * Typ: Molekül
 * State: Read-only, den Wert rechnet der Aufrufer aus
 * Befüllung: Daten-Props (value von 0 bis 100, label für Screenreader, size)
 * Atome: Progress
 * Zustände: halb · leer · voll · groß
 * @example <ProgressBar value={50} label="Upload"/>
 */
export function ProgressBar({value, label, size = "sm"}: ProgressBarProps) {
  return (
    <div className="flex w-full items-center gap-2">
      <Progress value={value} aria-label={label} aria-valuenow={value} className={size === "sm" ? "h-1.5" : "h-2"}/>
      <span className="w-10 shrink-0 text-right text-sm font-semibold text-primary-text">{value}%</span>
    </div>
  )
}
