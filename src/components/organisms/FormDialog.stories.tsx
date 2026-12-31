import {withControlledArg} from "../../../.storybook/controlled-arg";
import preview from "../../../.storybook/preview";
import {FormField} from "@/components/molecules/FormField";
import {SubmitButton} from "@/components/molecules/SubmitButton";

const form = (
  <form className="flex flex-col gap-3" onSubmit={event => event.preventDefault()}>
    <FormField id="date" label="Date" type="date"/>
    <FormField id="start" label="Start" type="time"/>
    <FormField id="end" label="End" type="time"/>
    <SubmitButton>Add schedule</SubmitButton>
  </form>
);
import {FormDialog} from "@/components/organisms/FormDialog";

const meta = preview.meta({
  title: "Organisms/FormDialog",
  component: FormDialog,
  args: {
    isOpen: true,
    onOpenChange: () => {},
    title: "Plan Push Ups",
    description: "Pick a day and a time slot.",
    children: form,
  },
  argTypes: {children: {control: false}},
  parameters: {frame: {width: 900, height: 480}},
  decorators: [withControlledArg("isOpen", "onOpenChange")],
});

export const Playground = meta.story();
export const Phone = meta.story({
  parameters: {frame: {width: 390, height: 640}},
  globals: {viewport: {value: "phone", isRotated: false}},
});
