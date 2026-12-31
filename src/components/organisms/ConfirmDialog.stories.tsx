import {expect, fireEvent, fn, screen, waitFor, within} from "storybook/test";
import preview from "../../../.storybook/preview";
import {Button} from "@/components/ui/button";
import {ConfirmDialog} from "@/components/organisms/ConfirmDialog";

const meta = preview.meta({
  title: "Organisms/ConfirmDialog",
  component: ConfirmDialog,
  args: {onConfirm: fn()},
  argTypes: {variant: {control: "select", options: ["destructive", "default"]}, trigger: {control: false}},
  parameters: {layout: "centered", frame: {width: 900, height: 360}},
  // Öffnet den Dialog. fireEvent statt userEvent, weil es den Fokus nicht holt: sonst springt die Seite Docs hierher
  play: async ({canvasElement}) => {
    fireEvent.click(within(canvasElement).getByRole("button"));
    await waitFor(() => expect(screen.getByRole("alertdialog")).toBeVisible());
  },
});

export const Playground = meta.story({
  args: {
    trigger: <Button variant="destructive">Delete</Button>,
    title: "Delete Push Ups?",
    description: "All its dates are deleted too. You cannot undo it.",
    confirmLabel: "Delete",
    variant: "destructive",
  },
});
export const OtherAction = meta.story({
  args: {
    trigger: <Button variant="outline">Log out</Button>,
    title: "Log out?",
    description: "Unsaved changes are lost.",
    confirmLabel: "Log out",
    variant: "default",
  },
});
export const Phone = meta.story({
  ...Playground.input,
  parameters: {frame: {width: 390, height: 480}},
  globals: {viewport: {value: "phone", isRotated: false}},
});
export const Closed = meta.story({
  ...Playground.input,
  parameters: {frame: {width: 900, height: 100}},
  play: async ({canvasElement}) => {
    await expect(within(canvasElement).getByRole("button")).toBeVisible();
  },
});
