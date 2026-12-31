import {examplePicture} from "../../../.storybook/example-picture";
import preview from "../../../.storybook/preview";
import {Avatar, AvatarFallback, AvatarImage} from "@/components/ui/avatar";

/** Ein rundes Bild mit einem Ersatz, solange kein Bild da ist. Mit Initialen ist es der PersonAvatar. */
const meta = preview.meta({
  title: "Atoms/Avatar",
  component: Avatar,
  argTypes: {size: {control: "select", options: ["default", "sm", "lg"]}, children: {control: false}, asChild: {control: false}},
});

export const Playground = meta.story({args: {size: "default", children: <AvatarFallback>AB</AvatarFallback>}});
export const WithImage = meta.story({args: {size: "lg", children: <><AvatarImage src={examplePicture} alt="Alex Berger"/><AvatarFallback>AB</AvatarFallback></>}});
