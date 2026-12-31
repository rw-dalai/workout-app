import preview from "../../../.storybook/preview";
import {Select, SelectContent, SelectItem, SelectTrigger, SelectValue} from "@/components/ui/select";

/** Eine Auswahl aus festen Werten. Mit Label und Fehlermeldung ist sie das SelectField. */
const meta = preview.meta({
  title: "Atoms/Select",
  component: Select,
  argTypes: {children: {control: false}},
  parameters: {controls: {include: ["children", "defaultValue", "value", "onValueChange", "disabled"]}},
});

export const Playground = meta.story({
  args: {
    defaultValue: "title",
    disabled: false,
    children: (
      <>
        <SelectTrigger aria-label="Sort"><SelectValue/></SelectTrigger>
        <SelectContent>
          <SelectItem value="title">Sort by title</SelectItem>
          <SelectItem value="date">Sort by date</SelectItem>
        </SelectContent>
      </>
    ),
  },
});
export const Placeholder = meta.story({
  args: {
    children: (
      <>
        <SelectTrigger aria-label="Role"><SelectValue placeholder="Choose a role"/></SelectTrigger>
        <SelectContent>
          <SelectItem value="user">USER</SelectItem>
          <SelectItem value="admin">ADMIN</SelectItem>
        </SelectContent>
      </>
    ),
  },
});
