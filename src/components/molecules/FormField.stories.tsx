import preview from "../../../.storybook/preview";
import {FormField} from "@/components/molecules/FormField";

const meta = preview.meta({
  title: "Molecules/FormField",
  component: FormField,
  decorators: [Story => <div className="max-w-sm"><Story/></div>],
  argTypes: {type: {control: "select", options: ["text", "email", "password", "date", "time", "file"]}},
});

export const Playground = meta.story({args: {id: "name", label: "Name", placeholder: "Alex Berger", error: "", type: "text", disabled: false}});
export const Filled = meta.story({args: {id: "name-filled", label: "Name", defaultValue: "Alex Berger"}});
export const Invalid = meta.story({args: {id: "name-invalid", label: "Name", defaultValue: "A", error: "At least 3 characters"}});
export const Date = meta.story({args: {id: "date", label: "Date", type: "date"}});
export const File = meta.story({args: {id: "picture", label: "Avatar picture", type: "file", className: "h-8 px-2.5"}});
