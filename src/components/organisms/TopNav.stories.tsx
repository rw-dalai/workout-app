import {DumbbellIcon} from "lucide-react";
import preview from "../../../.storybook/preview";
import {AccentSwitcher} from "@/components/molecules/AccentSwitcher";
import {PersonAvatar} from "@/components/molecules/PersonAvatar";
import {TopNav} from "@/components/organisms/TopNav";
import {Button} from "@/components/ui/button";

const meta = preview.meta({
  title: "Organisms/TopNav",
  component: TopNav,
  args: {icon: DumbbellIcon, title: "Workout Tracker"},
  argTypes: {icon: {control: false}, actions: {control: false}},
  parameters: {layout: "fullscreen", frame: {width: 900, height: 80}},
});

export const Playground = meta.story({
  args: {
    actions: (
      <>
        <AccentSwitcher
          options={[
            {value: "green", label: "Green", color: "var(--theme-default)"},
            {value: "pink", label: "Pink", color: "var(--theme-alternative)"},
          ]}
          value="green"
          onValueChange={() => {}}/>
        <PersonAvatar name="Alex Berger"/>
      </>
    ),
  },
});
export const LoggedOut = meta.story({args: {actions: <Button size="sm" className="font-semibold">Log in</Button>}});
export const Phone = meta.story({
  ...Playground.input,
  parameters: {frame: {width: 390, height: 80}},
  globals: {viewport: {value: "phone", isRotated: false}},
});
