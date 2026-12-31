// Install: npx shadcn@latest add dialog
import type {ReactNode} from "react";
import {Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle} from "@/components/ui/dialog";

type FormDialogProps = {
  isOpen: boolean,
  onOpenChange: (isOpen: boolean) => void,
  title: string,
  description: string,
  children: ReactNode,
}

/**
 * Der Rahmen um ein Formular, das sich über die Seite legt.
 * Typ: Organismus
 * State: Controlled, offen oder zu hält der Aufrufer, damit er nach dem Speichern schließen kann
 * Befüllung: Daten-Props (isOpen, title, description), Callback-Prop (onOpenChange), children (das Formular)
 * Atome: Dialog
 * Zustände: offen · Handy
 * @example
 * <FormDialog isOpen={isOpen} onOpenChange={setIsOpen} title="New entry" description="Fill in the form.">
 *   <EntryForm/>
 * </FormDialog>
 */
export function FormDialog({isOpen, onOpenChange, title, description, children}: FormDialogProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="border">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>

        {children}
      </DialogContent>
    </Dialog>
  )
}
