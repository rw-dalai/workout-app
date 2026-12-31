// Install: npx shadcn@latest add drawer
import type {ReactNode} from "react";
import {Drawer, DrawerContent, DrawerDescription, DrawerFooter, DrawerHeader, DrawerTitle} from "@/components/ui/drawer";

type BottomSheetProps = {
  isOpen: boolean,
  onOpenChange: (isOpen: boolean) => void,
  title: string,
  description: string,
  children: ReactNode,
  footer?: ReactNode,
}

/**
 * Ein Panel von unten, am Handy zieht man es mit dem Daumen wieder zu.
 * Typ: Organismus
 * State: Controlled, offen oder zu hält der Aufrufer
 * Befüllung: Daten-Props (isOpen, title, description), Callback-Prop (onOpenChange), children, Slot-Prop (footer)
 * Atome: Drawer
 * Zustände: offen · mit Fuß
 * @example
 * <BottomSheet isOpen={isOpen} onOpenChange={setIsOpen} title="Sort by" description="Choose one.">
 *   Content
 * </BottomSheet>
 */
export function BottomSheet({isOpen, onOpenChange, title, description, children, footer}: BottomSheetProps) {
  return (
    <Drawer open={isOpen} onOpenChange={onOpenChange}>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>{title}</DrawerTitle>
          <DrawerDescription>{description}</DrawerDescription>
        </DrawerHeader>

        <div className="overflow-y-auto px-4 pb-4">{children}</div>
        {footer && <DrawerFooter>{footer}</DrawerFooter>}
      </DrawerContent>
    </Drawer>
  )
}
