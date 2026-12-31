import preview from "../../../.storybook/preview";
import {SearchField} from "@/components/molecules/SearchField";

const meta = preview.meta({
  title: "Molecules/SearchField",
  component: SearchField,
  decorators: [Story => <div className="max-w-sm"><Story/></div>],
});

export const Playground = meta.story({args: {id: "search", label: "Search", placeholder: "Search by title", disabled: false}});
export const Filled = meta.story({args: {id: "search-filled", label: "Search", defaultValue: "Push"}});
