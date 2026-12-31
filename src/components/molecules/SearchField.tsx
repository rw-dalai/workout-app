// Install: npx shadcn@latest add input label
import {Input} from "@/components/ui/input";
import {Label} from "@/components/ui/label";
import {cn} from "@/lib/utils";

type SearchFieldProps = Omit<React.ComponentProps<"input">, "type"> & {
  id: string,
  label: string,
}

/**
 * Ein Suchfeld über einer Liste, der Platzhalter sagt, wonach man sucht.
 * Typ: Molekül
 * State: Uncontrolled, den Wert hält der Browser, außer der Aufrufer übergibt value
 * Befüllung: Daten-Props (id, label), jede weitere Prop geht an das Input
 * Atome: Input, Label (unsichtbar, für Screenreader)
 * Zustände: leer · gefüllt
 * @example <SearchField id="search" label="Search" placeholder="Search by name"/>
 */
export function SearchField({id, label, className, ...inputProps}: SearchFieldProps) {
  return (
    <div className="w-full">
      <Label htmlFor={id} className="sr-only">{label}</Label>
      <Input id={id} type="search" className={cn("h-9 px-3", className)} {...inputProps}/>
    </div>
  )
}
