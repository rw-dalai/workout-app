// Install: npx shadcn@latest add select label
import {Label} from "@/components/ui/label";
import {Select, SelectContent, SelectItem, SelectTrigger, SelectValue} from "@/components/ui/select";
import {cn} from "@/lib/utils";

type SelectFieldProps = React.ComponentProps<typeof Select> & {
  id: string,
  label: string,
  options: {value: string, label: string}[],
  placeholder?: string,
  error?: string,
  variant?: "form" | "filter",
}

/**
 * Eine beschriftete Auswahl aus festen Werten, im Formular oder kompakt als Filter über einer Liste.
 * Typ: Molekül
 * State: Uncontrolled, den Wert hält das Select, außer der Aufrufer übergibt value
 * Befüllung: Daten-Props (id, label, options, placeholder, error, variant), jede weitere Prop geht an das Select
 * Atome: Select, Label
 * Zustände: leer · gewählt · ungültig · Filter (ohne sichtbares Label)
 * @example <SelectField id="size" label="Size" options={[{value: "s", label: "Small"}]} defaultValue="s"/>
 */
export function SelectField({id, label, options, placeholder, error, variant = "form", ...selectProps}: SelectFieldProps) {
  const errorId = `${id}-error`;
  const isFilter = variant === "filter";

  return (
    <div className="flex flex-col gap-1.5">
      <Label htmlFor={id} className={isFilter ? "sr-only" : "text-label-foreground"}>{label}</Label>

      <Select {...selectProps}>
        <SelectTrigger
          id={id}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          className={cn("font-medium", isFilter ? "data-[size=default]:h-9" : "w-full data-[size=default]:h-10")}>
          <SelectValue placeholder={placeholder}/>
        </SelectTrigger>

        <SelectContent position="popper">
          {options.map(option =>
            <SelectItem key={option.value} value={option.value}>{option.label}</SelectItem>
          )}
        </SelectContent>
      </Select>

      {error && <p id={errorId} className="text-sm text-destructive">{error}</p>}
    </div>
  )
}
