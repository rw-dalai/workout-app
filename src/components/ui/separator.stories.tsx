import preview from "../../../.storybook/preview";
import {Separator} from "@/components/ui/separator";

/** Eine feine Linie zwischen zwei Bereichen. */
const meta = preview.meta({
  title: "Atoms/Separator",
  component: Separator,
  decorators: [Story => <div className="flex h-10 max-w-sm items-center"><Story/></div>],
  argTypes: {orientation: {control: "select", options: ["horizontal", "vertical"]}, asChild: {control: false}},
});

export const Playground = meta.story({args: {orientation: "horizontal"}});
export const Vertical = meta.story({args: {orientation: "vertical"}});
