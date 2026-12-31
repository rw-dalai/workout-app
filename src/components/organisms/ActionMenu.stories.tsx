import {LogOutIcon, UserIcon} from "lucide-react";
import {expect, fn, screen, userEvent, waitFor, within} from "storybook/test";
import preview from "../../../.storybook/preview";
import {PersonAvatar} from "@/components/molecules/PersonAvatar";
import {Button} from "@/components/ui/button";
import {ActionMenu} from "@/components/organisms/ActionMenu";

const meta = preview.meta({
  title: "Organisms/ActionMenu",
  component: ActionMenu,
  args: {
    trigger: <Button variant="ghost" size="icon" aria-label="AB, open menu" className="rounded-full"><PersonAvatar name="Alex Berger"/></Button>,
    title: "Alex Berger",
    items: [
      {label: "Profile", icon: UserIcon, onSelect: fn()},
      {label: "Log out", icon: LogOutIcon, onSelect: fn(), variant: "destructive"},
    ],
  },
  argTypes: {trigger: {control: false}, items: {control: false}},
  parameters: {layout: "centered"},
  // Öffnet das Menü, wie es ein Mensch tut. Auf der Seite Docs klickt man selbst, dort kann nur ein Menü offen sein
  play: async ({canvasElement}) => {
    await userEvent.click(within(canvasElement).getByRole("button"));
    await waitFor(() => expect(screen.getByRole("menu")).toBeVisible());
  },
});

/** Ein Klick auf den Avatar öffnet das Menü. */
export const Playground = meta.story({args: {detail: "alex@example.com"}});
/** Ein Klick auf den Avatar öffnet das Menü, hier ohne die Email unter dem Namen. */
export const WithoutDetail = meta.story();
