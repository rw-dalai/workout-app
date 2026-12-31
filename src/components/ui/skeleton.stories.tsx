import preview from "../../../.storybook/preview";
import {Skeleton} from "@/components/ui/skeleton";

/** Ein graues Feld, das Platz für Inhalt hält, der noch lädt. */
const meta = preview.meta({
  title: "Atoms/Skeleton",
  decorators: [Story => <div className="max-w-sm"><Story/></div>],
  component: Skeleton,
});

export const Playground = meta.story({args: {className: "h-16 rounded-xl"}});
export const Line = meta.story({args: {className: "h-4 w-40"}});
