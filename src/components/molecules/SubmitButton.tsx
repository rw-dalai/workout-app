// Install: npx shadcn@latest add button spinner
import {Button} from "@/components/ui/button";
import {Spinner} from "@/components/ui/spinner";
import {cn} from "@/lib/utils";

type SubmitButtonProps = Omit<React.ComponentProps<typeof Button>, "type" | "variant" | "size" | "asChild"> & {
  isPending?: boolean,
}

/**
 * Der breite Button am Ende eines Formulars, gesperrt, solange der Aufrufer auf den Server wartet.
 * Typ: Molekül
 * State: Read-only, ob gewartet wird, sagt der Aufrufer mit isPending
 * Befüllung: children (der Text), Daten-Prop (isPending), jede weitere Prop geht an den Button
 * Atome: Button, Spinner
 * Zustände: bereit · wartet (gesperrt, mit Spinner)
 * @example <SubmitButton isPending={isSaving}>Save</SubmitButton>
 */
export function SubmitButton({isPending = false, disabled, className, children, ...buttonProps}: SubmitButtonProps) {
  return (
    <Button
      type="submit"
      disabled={isPending || disabled}
      className={cn("h-10 w-full font-semibold shadow-glow", className)}
      {...buttonProps}>
      {isPending && <Spinner/>}
      {children}
    </Button>
  )
}
