import {fn} from "storybook/test";
import preview from "../../../.storybook/preview";
import {SubmitButton} from "@/components/molecules/SubmitButton";

const meta = preview.meta({
  title: "Molecules/SubmitButton",
  component: SubmitButton,
  decorators: [Story => <div className="max-w-sm"><Story/></div>],
  args: {onClick: fn()},
});

export const Playground = meta.story({args: {children: "Create account", isPending: false}});
export const Pending = meta.story({args: {children: "Create account", isPending: true}});
