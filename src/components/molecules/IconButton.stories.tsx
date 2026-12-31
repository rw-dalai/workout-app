import {PencilIcon, Trash2Icon} from "lucide-react";
import {fn} from "storybook/test";
import preview from "../../../.storybook/preview";
import {IconButton} from "@/components/molecules/IconButton";

const meta = preview.meta({
  title: "Molecules/IconButton",
  component: IconButton,
  args: {onClick: fn()},
  argTypes: {
    icon: {control: false},
    tone: {control: "select", options: ["default", "danger"]},
    size: {control: "select", options: ["default", "sm"]},
  },
});

export const Playground = meta.story({args: {icon: PencilIcon, label: "Edit", tone: "default", size: "default", disabled: false}});
export const Danger = meta.story({args: {icon: Trash2Icon, label: "Delete", tone: "danger"}});
export const Small = meta.story({args: {icon: Trash2Icon, label: "Delete", tone: "danger", size: "sm"}});
export const Disabled = meta.story({args: {icon: PencilIcon, label: "Edit", disabled: true}});
