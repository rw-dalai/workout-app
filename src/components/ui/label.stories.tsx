import preview from "../../../.storybook/preview";
import {Label} from "@/components/ui/label";

/** Die Beschriftung eines Eingabe Elements, ein Klick darauf setzt den Fokus. */
const meta = preview.meta({
  title: "Atoms/Label",
  component: Label,
  argTypes: {asChild: {control: false}},
});

export const Playground = meta.story({args: {children: "Email"}});
