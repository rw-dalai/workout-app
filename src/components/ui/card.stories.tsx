import preview from "../../../.storybook/preview";
import {Card, CardContent, CardDescription, CardHeader, CardTitle} from "@/components/ui/card";

/** Ein gerahmter Block. Mit festem Aufbau ist er die SectionCard. */
const meta = preview.meta({
  title: "Atoms/Card",
  decorators: [Story => <div className="max-w-sm"><Story/></div>],
  component: Card,
  argTypes: {size: {control: "select", options: ["default", "sm"]}, children: {control: false}},
});

export const Playground = meta.story({
  args: {
    size: "default",
    children: (
      <>
        <CardHeader>
          <CardTitle>Profile</CardTitle>
          <CardDescription>What others see</CardDescription>
        </CardHeader>
        <CardContent>Alex Berger</CardContent>
      </>
    ),
  },
});
export const Small = meta.story({
  args: {
    size: "sm",
    children: (
      <>
        <CardHeader><CardTitle>Profile</CardTitle></CardHeader>
        <CardContent>Alex Berger</CardContent>
      </>
    ),
  },
});
