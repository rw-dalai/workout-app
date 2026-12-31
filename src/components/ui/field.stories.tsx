import preview from "../../../.storybook/preview";
import {Field, FieldDescription, FieldError, FieldLabel} from "@/components/ui/field";
import {Input} from "@/components/ui/input";

/** Ordnet Label, Eingabe Element und Fehlermeldung an. Fertig zusammengesetzt ist es das FormField. */
const meta = preview.meta({
  title: "Atoms/Field",
  decorators: [Story => <div className="max-w-sm"><Story/></div>],
  component: Field,
  argTypes: {orientation: {control: "select", options: ["vertical", "horizontal", "responsive"]}, children: {control: false}},
});

export const Playground = meta.story({
  args: {
    orientation: "vertical",
    children: (
      <>
        <FieldLabel htmlFor="email">Email</FieldLabel>
        <Input id="email" placeholder="alex@example.com"/>
        <FieldDescription>We never share it.</FieldDescription>
      </>
    ),
  },
});
export const Invalid = meta.story({
  args: {
    "data-invalid": true,
    children: (
      <>
        <FieldLabel htmlFor="email-invalid">Email</FieldLabel>
        <Input id="email-invalid" aria-invalid defaultValue="alex"/>
        <FieldError>Not an email address</FieldError>
      </>
    ),
  },
});
