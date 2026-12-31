import {withControlledArg} from "../../../.storybook/controlled-arg";
import preview from "../../../.storybook/preview";
import {CheckboxField} from "@/components/molecules/CheckboxField";
import {SelectField} from "@/components/molecules/SelectField";
import {Button} from "@/components/ui/button";

const filters = (
  <div className="flex flex-col gap-4">
    <SelectField id="sort" label="Sort by" defaultValue="title" options={[{value: "title", label: "Title"}, {value: "date", label: "Date"}]}/>
    <CheckboxField id="only-open" label="Only open entries"/>
  </div>
);
import {SideSheet} from "@/components/organisms/SideSheet";

const meta = preview.meta({
  title: "Organisms/SideSheet",
  component: SideSheet,
  args: {
    isOpen: true,
    onOpenChange: () => {},
    title: "Filter",
    description: "Show only what you need.",
    children: filters,
    footer: <Button>Apply</Button>,
  },
  argTypes: {
    side: {control: "select", options: ["left", "right"]},
    children: {control: false},
    footer: {control: false},
  },
  parameters: {frame: {width: 900, height: 480}},
  decorators: [withControlledArg("isOpen", "onOpenChange")],
});

export const Playground = meta.story({args: {side: "right"}});
export const Left = meta.story({args: {side: "left"}});
