import preview from "../../../.storybook/preview";
import {Progress} from "@/components/ui/progress";

/** Ein Balken ohne Zahl. Mit der Prozentzahl daneben ist er die ProgressBar. */
const meta = preview.meta({
  title: "Atoms/Progress",
  decorators: [Story => <div className="max-w-sm"><Story/></div>],
  component: Progress,
  args: {"aria-label": "Progress"},
  argTypes: {value: {control: {type: "range", min: 0, max: 100}}, asChild: {control: false}},
});

export const Playground = meta.story({args: {value: 50}});
export const Empty = meta.story({args: {value: 0}});
export const Full = meta.story({args: {value: 100}});
