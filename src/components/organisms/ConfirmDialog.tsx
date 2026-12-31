// Install: npx shadcn@latest add alert-dialog
import type {ReactNode} from "react";
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription,
  AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

type ConfirmDialogProps = {
  trigger: ReactNode,
  title: string,
  description: string,
  confirmLabel: string,
  onConfirm: () => void,
  variant?: "destructive" | "default",
}

/**
 * Fragt nach, bevor eine Aktion läuft, Cancel ist immer die sichere Wahl.
 * Typ: Organismus
 * State: Uncontrolled, offen oder zu hält der AlertDialog selbst
 * Befüllung: Slot-Prop (trigger), Daten-Props (title, description, confirmLabel, variant), Callback-Prop (onConfirm)
 * Atome: AlertDialog
 * Zustände: offen, Löschen (destructive) · offen, andere Aktion (default) · Handy · zu
 * @example
 * <ConfirmDialog trigger={<Button>Delete</Button>} title="Delete this entry?"
 *   description="You cannot undo it." confirmLabel="Delete" onConfirm={handleDelete}/>
 */
export function ConfirmDialog({trigger, title, description, confirmLabel, onConfirm, variant = "destructive"}: ConfirmDialogProps) {
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>{trigger}</AlertDialogTrigger>

      <AlertDialogContent className="border">
        <AlertDialogHeader>
          <AlertDialogTitle>{title}</AlertDialogTitle>
          <AlertDialogDescription>{description}</AlertDialogDescription>
        </AlertDialogHeader>

        <AlertDialogFooter className="bg-surface-inset">
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction
            onClick={onConfirm}
            className={variant === "destructive" ? "bg-destructive-solid! text-destructive-solid-foreground! hover:bg-destructive-solid/80!" : undefined}>
            {confirmLabel}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
