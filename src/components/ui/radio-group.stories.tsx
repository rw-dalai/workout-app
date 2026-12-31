import preview from "../../../.storybook/preview";
import {Label} from "@/components/ui/label";
import {RadioGroup, RadioGroupItem} from "@/components/ui/radio-group";

/** Eine Auswahl, bei der man alle Möglichkeiten sieht und genau eine gilt. */
const meta = preview.meta({
  title: "Atoms/RadioGroup",
  component: RadioGroup,
  args: {"aria-label": "Role"},
  argTypes: {children: {control: false}},
  parameters: {controls: {include: ["children", "defaultValue", "value", "onValueChange", "disabled"]}},
});

export const Playground = meta.story({
  args: {
    defaultValue: "user",
    disabled: false,
    children: (
      <>
        <Label><RadioGroupItem value="user"/>User</Label>
        <Label><RadioGroupItem value="admin"/>Admin</Label>
      </>
    ),
  },
});
