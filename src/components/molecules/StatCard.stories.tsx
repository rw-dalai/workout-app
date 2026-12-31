import preview from "../../../.storybook/preview";
import {StatCard} from "@/components/molecules/StatCard";

const meta = preview.meta({
  title: "Molecules/StatCard",
  component: StatCard,
  decorators: [Story => <div className="max-w-2xl"><Story/></div>],
});

export const Playground = meta.story({args: {title: "Current streak", value: 2, hint: "days in a row"}});
export const TextValue = meta.story({args: {title: "Time this week", value: "1 h 30", hint: "since Monday"}});
