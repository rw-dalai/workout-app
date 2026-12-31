import {withControlledArg} from "../../../.storybook/controlled-arg";
import preview from "../../../.storybook/preview";
import {AccentSwitcher} from "@/components/molecules/AccentSwitcher";

const meta = preview.meta({
  title: "Molecules/AccentSwitcher",
  component: AccentSwitcher,
  args: {
    options: [
      {value: "green", label: "Green", color: "var(--theme-default)"},
      {value: "pink", label: "Pink", color: "var(--theme-alternative)"},
    ],
    onValueChange: () => {},
  },
  argTypes: {value: {control: "select", options: ["green", "pink"]}},
  decorators: [withControlledArg("value", "onValueChange")],
});

export const Playground = meta.story({args: {value: "green"}});
export const SecondSelected = meta.story({args: {value: "pink"}});
