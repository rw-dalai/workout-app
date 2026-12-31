import preview from "../../../.storybook/preview";
import {TextLink} from "@/components/molecules/TextLink";
import {EmptyState} from "@/components/molecules/EmptyState";

const meta = preview.meta({
  title: "Molecules/EmptyState",
  component: EmptyState,
  argTypes: {variant: {control: "select", options: ["hint", "page"]}, action: {control: false}},
});

export const Playground = meta.story({args: {message: "Nothing planned", variant: "hint"}});
export const Page = meta.story({args: {message: "You are not allowed to see this page", variant: "page"}});
export const WithAction = meta.story({
  args: {message: "This page does not exist.", variant: "page", action: <TextLink><a href="#start">Back to the start</a></TextLink>},
});
