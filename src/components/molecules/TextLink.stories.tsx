import preview from "../../../.storybook/preview";
import {TextLink} from "@/components/molecules/TextLink";

const meta = preview.meta({
  title: "Molecules/TextLink",
  component: TextLink,
  argTypes: {children: {control: false}},
});

export const Playground = meta.story({args: {children: <a href="#start">Back to the start</a>}});
export const InSentence = meta.story({
  args: {children: <a href="#register">Register</a>},
  decorators: [Story => <p className="text-sm text-muted-foreground">No account yet? <Story/></p>],
});
