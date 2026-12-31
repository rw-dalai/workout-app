import {CalendarDaysIcon, FlameIcon, ListChecksIcon} from "lucide-react";
import {MemoryRouter} from "react-router";
import preview from "../../../.storybook/preview";
import {BottomNav} from "@/components/organisms/BottomNav";

const meta = preview.meta({
  title: "Organisms/BottomNav",
  component: BottomNav,
  args: {
    links: [
      {to: "/workouts", label: "Workouts", icon: ListChecksIcon},
      {to: "/agenda", label: "Agenda", icon: CalendarDaysIcon},
      {to: "/progress", label: "Progress", icon: FlameIcon},
    ],
  },
  argTypes: {links: {control: false}},
  parameters: {layout: "fullscreen", frame: {width: 390, height: 200}},
  // Ein Link braucht einen Router, startPath sagt, welche Seite gerade offen ist
  decorators: [(Story, context) => (
    <MemoryRouter initialEntries={[context.parameters.startPath ?? "/workouts"]}><Story/></MemoryRouter>
  )],
  globals: {viewport: {value: "phone", isRotated: false}},
});

export const Playground = meta.story();
export const NothingActive = meta.story({parameters: {startPath: "/login"}});
