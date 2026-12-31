import {examplePicture} from "../../../.storybook/example-picture";
import preview from "../../../.storybook/preview";
import {PersonRow} from "@/components/molecules/PersonRow";

const meta = preview.meta({
  title: "Molecules/PersonRow",
  component: PersonRow,
  decorators: [Story => <div className="max-w-sm"><Story/></div>],
});

export const Playground = meta.story({args: {name: "Alex Berger", detail: "alex@example.com"}});
export const WithImage = meta.story({args: {name: "Alex Berger", detail: "alex@example.com", imageUrl: examplePicture}});
