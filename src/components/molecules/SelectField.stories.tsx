import preview from "../../../.storybook/preview";
import {SelectField} from "@/components/molecules/SelectField";

const meta = preview.meta({
  title: "Molecules/SelectField",
  component: SelectField,
  decorators: [Story => <div className="max-w-sm"><Story/></div>],
  args: {options: [{value: "low", label: "LOW"}, {value: "medium", label: "MEDIUM"}, {value: "high", label: "HIGH"}]},
  argTypes: {variant: {control: "select", options: ["form", "filter"]}, children: {control: false}},
  // Ohne die vielen Props, die nur durchgereicht werden
  parameters: {controls: {include: ["id", "label", "options", "defaultValue", "placeholder", "error", "variant", "disabled", "onValueChange"]}},
});

export const Playground = meta.story({args: {id: "level", label: "Level", defaultValue: "medium", placeholder: "Choose a level", error: "", variant: "form", disabled: false}});
export const Empty = meta.story({args: {id: "level-empty", label: "Level", placeholder: "Choose a level"}});
export const Invalid = meta.story({args: {id: "level-invalid", label: "Level", placeholder: "Choose a level", error: "Please choose a level"}});
export const Filter = meta.story({
  args: {
    id: "level-filter",
    label: "Filter by level",
    options: [{value: "all", label: "All levels"}, {value: "low", label: "LOW"}, {value: "medium", label: "MEDIUM"}, {value: "high", label: "HIGH"}],
    defaultValue: "all",
    variant: "filter",
  },
});
