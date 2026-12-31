// Install: npx shadcn@latest add input label
import {Input} from "@/components/ui/input";
import {Label} from "@/components/ui/label";
import {cn} from "@/lib/utils";

type FormFieldProps = React.ComponentProps<"input"> & {
  id: string,
  label: string,
  error?: string,
}

/**
 * Ein beschriftetes Eingabefeld mit seiner Fehlermeldung direkt darunter.
 * Typ: Molekül
 * State: Uncontrolled, den Wert hält der Browser oder die Formular Bibliothek des Aufrufers
 * Befüllung: Daten-Props (id, label, error), jede weitere Prop geht an das Input
 * Atome: Input, Label
 * Zustände: leer · gefüllt · ungültig (rote Meldung unter dem Feld) · Datum · Datei
 * @example <FormField id="title" label="Title" error="At least 3 characters"/>
 */
export function FormField({id, label, error, className, ...inputProps}: FormFieldProps) {
  const errorId = `${id}-error`;

  return (
    <div className="flex flex-col gap-1.5">
      <Label htmlFor={id} className="text-label-foreground">{label}</Label>

      <Input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        className={cn("h-10 px-3", className)}
        {...inputProps}/>

      {error && <p id={errorId} className="text-sm text-destructive">{error}</p>}
    </div>
  )
}
