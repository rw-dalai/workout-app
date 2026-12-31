import preview from "../../../.storybook/preview";
import {Spinner} from "@/components/ui/spinner";

/** Dreht sich, solange etwas lädt. */
const meta = preview.meta({
  title: "Atoms/Spinner",
  component: Spinner,
});

export const Playground = meta.story({args: {className: "size-4"}});
export const Large = meta.story({args: {className: "size-8 text-primary-text"}});
