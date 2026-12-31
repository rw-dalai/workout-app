import {PlusIcon} from "lucide-react";
import {fn} from "storybook/test";
import preview from "../../../.storybook/preview";
import {Button} from "@/components/ui/button";

/** Löst eine Aktion aus. Die Variante zeigt, wie wichtig sie ist. */
const meta = preview.meta({
  title: "Atoms/Button",
  component: Button,
  args: {onClick: fn()},
  argTypes: {
    variant: {control: "select", options: ["default", "outline", "secondary", "ghost", "destructive", "link"]},
    size: {control: "select", options: ["default", "xs", "sm", "lg", "icon", "icon-xs", "icon-sm", "icon-lg"]},
    asChild: {control: false},
  },
});

export const Playground = meta.story({args: {children: "Save", variant: "default", size: "default", disabled: false}});
export const Outline = meta.story({args: {children: "Next", variant: "outline"}});
export const Secondary = meta.story({args: {children: "Edit", variant: "secondary"}});
export const Ghost = meta.story({args: {children: "Skip", variant: "ghost"}});
export const Destructive = meta.story({args: {children: "Clear all", variant: "destructive"}});
export const Link = meta.story({args: {children: "Read more", variant: "link"}});
export const SmallWithIcon = meta.story({args: {children: <><PlusIcon/>Add schedule</>, size: "sm", className: "font-semibold"}});
export const Disabled = meta.story({args: {children: "Save", disabled: true}});
