import preview from "../../../.storybook/preview";
import {LoadingState} from "@/components/molecules/LoadingState";

const meta = preview.meta({
  title: "Molecules/LoadingState",
  component: LoadingState,
  decorators: [Story => <div className="max-w-2xl"><Story/></div>],
  argTypes: {
    variant: {control: "select", options: ["rows", "spinner"]},
    rowCount: {control: {type: "range", min: 1, max: 6}},
  },
});

export const Playground = meta.story({args: {label: "Loading entries", variant: "rows", rowCount: 3}});
export const WithSpinner = meta.story({args: {label: "Loading entries", variant: "spinner"}});
