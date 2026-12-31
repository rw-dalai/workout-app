import {toast} from "sonner";
import {expect, screen, waitFor} from "storybook/test";
import preview from "../../../.storybook/preview";
import {Button} from "@/components/ui/button";
import {Toaster} from "@/components/ui/sonner";

// Die Meldung soll stehen bleiben, solange man sie ansieht
const LONG_ENOUGH_MS = 60_000;

/** Zeigt kurze Meldungen am Rand. Er steht einmal in der Shell, toast.success("Saved") zeigt darin eine Meldung. */
const meta = preview.meta({
  title: "Atoms/Toaster",
  component: Toaster,
  argTypes: {position: {control: "select", options: ["bottom-right", "bottom-center", "top-right", "top-center"]}},
  parameters: {
    frame: {height: 260},
    controls: {include: ["position", "richColors", "duration", "closeButton", "expand"]},
  },
  // Die Farben der Meldung folgen dem Schalter hell und dunkel, die Buttons lösen die Meldungen aus
  decorators: [(Story, context) => (
    <div className="flex gap-2">
      <Button onClick={() => toast.success("Saved")}>Success</Button>
      <Button variant="outline" onClick={() => toast.error("Could not save")}>Error</Button>
      <Button variant="outline" onClick={() => toast("Nothing changed")}>Neutral</Button>
      <Story args={{...context.args, theme: context.globals.theme === "dark" ? "dark" : "light"}}/>
    </div>
  )],
  beforeEach: () => () => { toast.dismiss(); },
});

export const Playground = meta.story({
  args: {richColors: true, position: "bottom-right", duration: LONG_ENOUGH_MS},
  play: async () => {
    toast.success("Saved");
    await waitFor(() => expect(screen.getByText("Saved")).toBeVisible());
  },
});
export const Error = meta.story({
  args: {richColors: true, duration: LONG_ENOUGH_MS},
  play: async () => {
    toast.error("Could not save");
    await waitFor(() => expect(screen.getByText("Could not save")).toBeVisible());
  },
});
