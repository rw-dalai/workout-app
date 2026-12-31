import {withControlledArg} from "../../../.storybook/controlled-arg";
import preview from "../../../.storybook/preview";
import {Label} from "@/components/ui/label";
import {RadioGroup, RadioGroupItem} from "@/components/ui/radio-group";
import {Button} from "@/components/ui/button";

const choices = (
  <RadioGroup defaultValue="title" aria-label="Sort by" className="gap-4">
    <Label><RadioGroupItem value="title"/>Title</Label>
    <Label><RadioGroupItem value="date"/>Date</Label>
  </RadioGroup>
);
import {BottomSheet} from "@/components/organisms/BottomSheet";

const meta = preview.meta({
  title: "Organisms/BottomSheet",
  component: BottomSheet,
  args: {
    isOpen: true,
    onOpenChange: () => {},
    title: "Sort by",
    description: "Choose one.",
    children: choices,
  },
  argTypes: {children: {control: false}, footer: {control: false}},
  parameters: {frame: {width: 390, height: 520}},
  decorators: [withControlledArg("isOpen", "onOpenChange")],
  globals: {viewport: {value: "phone", isRotated: false}},
});

export const Playground = meta.story();
export const WithFooter = meta.story({args: {footer: <Button>Apply</Button>}});
