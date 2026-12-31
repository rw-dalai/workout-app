// Install: npx shadcn@latest add sheet
import type {ReactNode} from "react";
import {Sheet, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle} from "@/components/ui/sheet";

type SideSheetProps = {
  isOpen: boolean,
  onOpenChange: (isOpen: boolean) => void,
  title: string,
  description: string,
  children: ReactNode,
  footer?: ReactNode,
  side?: "left" | "right",
}

/**
 * Ein Panel von der Seitenkante, zum Beispiel für Filter neben einer Liste.
 * Typ: Organismus
 * State: Controlled, offen oder zu hält der Aufrufer
 * Befüllung: Daten-Props (isOpen, title, description, side), Callback-Prop (onOpenChange), children, Slot-Prop (footer)
 * Atome: Sheet
 * Zustände: offen, rechts · offen, links
 * @example
 * <SideSheet isOpen={isOpen} onOpenChange={setIsOpen} title="Filter" description="Narrow the list.">
 *   Content
 * </SideSheet>
 */
export function SideSheet({isOpen, onOpenChange, title, description, children, footer, side = "right"}: SideSheetProps) {
  return (
    <Sheet open={isOpen} onOpenChange={onOpenChange}>
      <SheetContent side={side}>
        <SheetHeader>
          <SheetTitle>{title}</SheetTitle>
          <SheetDescription>{description}</SheetDescription>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto px-4">{children}</div>
        {footer && <SheetFooter>{footer}</SheetFooter>}
      </SheetContent>
    </Sheet>
  )
}
