import preview from "../../../.storybook/preview";
import {Input} from "@/components/ui/input";

/** Ein Eingabefeld. Mit Label und Fehlermeldung ist es das FormField. */
const meta = preview.meta({
  title: "Atoms/Input",
  decorators: [Story => <div className="max-w-sm"><Story/></div>],
  component: Input,
  args: {"aria-label": "Name"},
  argTypes: {type: {control: "select", options: ["text", "email", "password", "date", "time", "number"]}},
});

export const Playground = meta.story({args: {placeholder: "Alex Berger", type: "text", disabled: false}});
export const Filled = meta.story({args: {defaultValue: "Alex Berger"}});
export const Invalid = meta.story({args: {defaultValue: "A", "aria-invalid": true}});
export const Disabled = meta.story({args: {defaultValue: "Alex Berger", disabled: true}});
