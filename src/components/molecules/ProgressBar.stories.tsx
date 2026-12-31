import preview from "../../../.storybook/preview";
import {ProgressBar} from "@/components/molecules/ProgressBar";

const meta = preview.meta({
  title: "Molecules/ProgressBar",
  component: ProgressBar,
  decorators: [Story => <div className="max-w-sm"><Story/></div>],
  argTypes: {
    value: {control: {type: "range", min: 0, max: 100}},
    size: {control: "select", options: ["sm", "md"]},
  },
});

export const Playground = meta.story({args: {value: 50, label: "Progress", size: "sm"}});
export const Empty = meta.story({args: {value: 0, label: "Progress"}});
export const Full = meta.story({args: {value: 100, label: "Progress"}});
export const Large = meta.story({args: {value: 33, label: "Progress", size: "md"}});
