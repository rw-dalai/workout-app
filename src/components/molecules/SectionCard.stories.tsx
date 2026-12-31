import {PlusIcon} from "lucide-react";
import preview from "../../../.storybook/preview";
import {Button} from "@/components/ui/button";
import {SectionCard} from "@/components/molecules/SectionCard";

const meta = preview.meta({
  title: "Molecules/SectionCard",
  component: SectionCard,
  decorators: [Story => <div className="max-w-2xl"><Story/></div>],
  argTypes: {action: {control: false}},
});

export const Playground = meta.story({args: {title: "Not found", children: "This page does not exist."}});
export const WithAction = meta.story({
  args: {
    title: "Schedules",
    action: <Button size="sm" className="font-semibold"><PlusIcon/>Add schedule</Button>,
    children: "Content of the section",
  },
});
