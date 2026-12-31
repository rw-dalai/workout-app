import {examplePicture} from "../../../.storybook/example-picture";
import preview from "../../../.storybook/preview";
import {PersonAvatar} from "@/components/molecules/PersonAvatar";

const meta = preview.meta({
  title: "Molecules/PersonAvatar",
  component: PersonAvatar,
  argTypes: {size: {control: "select", options: ["sm", "lg"]}},
});

export const Playground = meta.story({args: {name: "Alex Berger", size: "sm"}});
export const Large = meta.story({args: {name: "Alex Berger", size: "lg"}});
export const WithImage = meta.story({args: {name: "Alex Berger", size: "lg", imageUrl: examplePicture}});
