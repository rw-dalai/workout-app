// Install: npx shadcn@latest add checkbox label
import {Checkbox} from "@/components/ui/checkbox";
import {Label} from "@/components/ui/label";

type CheckboxFieldProps = React.ComponentProps<typeof Checkbox> & {
  id: string,
  label: string,
}

/**
 * Eine Checkbox mit ihrem Text daneben, ein Klick auf den Text schaltet sie um.
 * Typ: Molekül
 * State: Uncontrolled, den Haken hält die Checkbox, außer der Aufrufer übergibt checked
 * Befüllung: Daten-Props (id, label), jede weitere Prop geht an die Checkbox
 * Atome: Checkbox, Label
 * Zustände: aus · an · gesperrt
 * @example <CheckboxField id="terms" label="I accept the terms"/>
 */
export function CheckboxField({id, label, ...checkboxProps}: CheckboxFieldProps) {
  return (
    <div className="flex items-center gap-2">
      <Checkbox id={id} {...checkboxProps}/>
      <Label htmlFor={id} className="text-label-foreground">{label}</Label>
    </div>
  )
}
