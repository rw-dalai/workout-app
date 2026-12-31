// Install: npx shadcn@latest add button
import {Button} from "@/components/ui/button";

type PagerProps = {
  onPrevious: () => void,
  onNext: () => void,
  label?: string,
  isPreviousDisabled?: boolean,
  isNextDisabled?: boolean,
}

/**
 * Blättert in einer Liste zurück und weiter.
 * Typ: Molekül
 * State: Read-only, auf welcher Seite man ist, weiß der Aufrufer
 * Befüllung: Callback-Props (onPrevious, onNext), Daten-Props (label, isPreviousDisabled, isNextDisabled)
 * Atome: Button
 * Zustände: beide Richtungen · erste Seite · letzte Seite · mit Seitenzahl
 * @example <Pager label="Page 2 of 5" onPrevious={handlePrevious} onNext={handleNext}/>
 */
export function Pager({onPrevious, onNext, label, isPreviousDisabled = false, isNextDisabled = false}: PagerProps) {
  return (
    <div className="flex items-center gap-2">
      <Button type="button" variant="outline" size="sm" disabled={isPreviousDisabled} onClick={onPrevious}>Previous</Button>
      {label && <span className="px-1 text-sm text-muted-foreground">{label}</span>}
      <Button type="button" variant="outline" size="sm" disabled={isNextDisabled} onClick={onNext}>Next</Button>
    </div>
  )
}
