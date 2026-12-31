// Install: npx shadcn@latest add radio-group
import type {CSSProperties} from "react";
import {RadioGroup, RadioGroupItem} from "@/components/ui/radio-group";

type AccentSwitcherProps = {
  options: {value: string, label: string, color: string}[],
  value: string,
  onValueChange: (value: string) => void,
}

/**
 * Farbpunkte zur Wahl der Akzentfarbe, einer ist gewählt.
 * Typ: Molekül
 * State: Controlled, die gewählte Farbe hält der Aufrufer
 * Befüllung: Daten-Props (options mit color aus dem Theme, value), Callback-Prop (onValueChange)
 * Atome: RadioGroup
 * Zustände: erste Farbe gewählt · zweite Farbe gewählt
 * @example
 * <AccentSwitcher options={[{value: "green", label: "Green", color: "var(--theme-default)"}]}
 *   value={accent} onValueChange={setAccent}/>
 */
export function AccentSwitcher({options, value, onValueChange}: AccentSwitcherProps) {
  return (
    <RadioGroup
      aria-label="Accent color"
      value={value}
      onValueChange={onValueChange}
      className="flex w-fit gap-1.5 rounded-full border bg-card p-1">
      {options.map(option =>
        <RadioGroupItem
          key={option.value}
          value={option.value}
          aria-label={option.label}
          style={{backgroundColor: option.color} as CSSProperties}
          className="size-5 border-transparent opacity-60 data-checked:border-transparent data-checked:opacity-100 data-checked:ring-2 data-checked:ring-foreground data-checked:ring-offset-2 data-checked:ring-offset-card *:hidden"/>
      )}
    </RadioGroup>
  )
}
