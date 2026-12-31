import preview from "../../../.storybook/preview";
import {Badge} from "@/components/ui/badge";

/** Eine kleine Marke mit einem Wort. Mit festen Farben je Status ist sie das StatusBadge. */
const meta = preview.meta({
  title: "Atoms/Badge",
  component: Badge,
  argTypes: {variant: {control: "select", options: ["default", "secondary", "destructive", "outline", "ghost", "link"]}, asChild: {control: false}},
});

export const Playground = meta.story({args: {children: "ADMIN", variant: "default"}});
export const Secondary = meta.story({args: {children: "USER", variant: "secondary"}});
export const Destructive = meta.story({args: {children: "Conflict", variant: "destructive"}});
export const Outline = meta.story({args: {children: "Draft", variant: "outline"}});
