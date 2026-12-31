import {fn} from "storybook/test";
import preview from "../../../.storybook/preview";
import {Pager} from "@/components/molecules/Pager";

const meta = preview.meta({
  title: "Molecules/Pager",
  component: Pager,
  args: {onPrevious: fn(), onNext: fn()},
});

export const Playground = meta.story({args: {label: "", isPreviousDisabled: false, isNextDisabled: false}});
export const FirstPage = meta.story({args: {isPreviousDisabled: true}});
export const LastPage = meta.story({args: {isNextDisabled: true}});
export const WithLabel = meta.story({args: {label: "Page 2 of 5"}});
