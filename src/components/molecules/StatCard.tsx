// Install: npx shadcn@latest add card
import {SectionCard} from "@/components/molecules/SectionCard";

type StatCardProps = {
  title: string,
  value: string | number,
  hint: string,
}

/**
 * Eine Card mit einer großen Zahl und einem Satz, der sie erklärt.
 * Typ: Molekül
 * State: Read-only, die Zahl rechnet der Aufrufer aus
 * Befüllung: Daten-Props (title, value, hint)
 * Atome: SectionCard
 * Zustände: Zahl · Text als Wert
 * @example <StatCard title="Open tasks" value={3} hint="due this week"/>
 */
export function StatCard({title, value, hint}: StatCardProps) {
  return (
    <SectionCard title={title}>
      <div className="flex flex-col gap-4">
        <p className="text-4xl font-bold text-primary-text">{value}</p>
        <p className="text-sm text-muted-foreground">{hint}</p>
      </div>
    </SectionCard>
  )
}
