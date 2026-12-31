import preview from "../../../.storybook/preview";
import {Checkbox} from "@/components/ui/checkbox";

/** Schaltet etwas an oder aus. Mit Text daneben ist sie das CheckboxField. */
const meta = preview.meta({
  title: "Atoms/Checkbox",
  component: Checkbox,
  args: {"aria-label": "Select"},
  argTypes: {asChild: {control: false}},
});

export const Playground = meta.story({args: {disabled: false}});
export const Checked = meta.story({args: {defaultChecked: true}});
export const Disabled = meta.story({args: {disabled: true}});
