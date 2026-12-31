import preview from "../../../.storybook/preview";
import {CheckboxField} from "@/components/molecules/CheckboxField";

const meta = preview.meta({
  title: "Molecules/CheckboxField",
  component: CheckboxField,
  argTypes: {asChild: {control: false}},
});

export const Playground = meta.story({args: {id: "reminder", label: "Send me a reminder", disabled: false}});
export const Checked = meta.story({args: {id: "reminder-checked", label: "Send me a reminder", defaultChecked: true}});
export const Disabled = meta.story({args: {id: "reminder-disabled", label: "Send me a reminder", disabled: true}});
