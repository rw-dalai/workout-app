import preview from "../../../.storybook/preview";
import {StatusBadge} from "@/components/molecules/StatusBadge";

const meta = preview.meta({
  title: "Molecules/StatusBadge",
  component: StatusBadge,
  argTypes: {tone: {control: "select", options: ["neutral", "success", "warning", "danger"]}},
});

export const Playground = meta.story({args: {label: "LOW", tone: "neutral"}});
export const Success = meta.story({args: {label: "Done", tone: "success"}});
export const Warning = meta.story({args: {label: "MEDIUM", tone: "warning"}});
export const Danger = meta.story({args: {label: "HIGH", tone: "danger"}});
