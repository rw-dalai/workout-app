// Install: npx shadcn@latest add skeleton spinner
import {Skeleton} from "@/components/ui/skeleton";
import {Spinner} from "@/components/ui/spinner";

type LoadingStateProps = {
  label: string,
  variant?: "rows" | "spinner",
  rowCount?: number,
}

/**
 * Steht dort, wo Daten noch laden: graue Zeilen für eine Liste oder ein Spinner mit Text.
 * Typ: Molekül
 * State: Read-only, ob noch geladen wird, entscheidet der Aufrufer
 * Befüllung: Daten-Props (label, variant, rowCount)
 * Atome: Skeleton, Spinner
 * Zustände: Zeilen (rows) · Spinner mit Text (spinner)
 * @example <LoadingState label="Loading entries" rowCount={3}/>
 */
export function LoadingState({label, variant = "rows", rowCount = 3}: LoadingStateProps) {
  if (variant === "spinner") {
    return (
      <p className="flex items-center gap-2 text-sm text-muted-foreground">
        <Spinner aria-label={label}/>
        <span aria-hidden="true">{label}</span>
      </p>
    )
  }

  return (
    <div role="status" aria-label={label} className="flex flex-col gap-2">
      {Array.from({length: rowCount}, (_, index) => <Skeleton key={index} className="h-16 rounded-xl"/>)}
    </div>
  )
}
