import preview from "../../../.storybook/preview";
import {Button} from "@/components/ui/button";
import {Item, ItemActions, ItemContent, ItemDescription, ItemTitle} from "@/components/ui/item";

/** Eine Zeile aus Inhalt und Aktionen. Mit festem Aufbau ist sie die ItemRow. */
const meta = preview.meta({
  title: "Atoms/Item",
  decorators: [Story => <div className="max-w-sm"><Story/></div>],
  component: Item,
  argTypes: {
    variant: {control: "select", options: ["default", "outline", "muted"]},
    size: {control: "select", options: ["default", "sm", "xs"]},
    children: {control: false},
    asChild: {control: false},
  },
});

export const Playground = meta.story({
  args: {
    variant: "outline",
    size: "default",
    children: (
      <>
        <ItemContent>
          <ItemTitle>Newsletter</ItemTitle>
          <ItemDescription>Once a month</ItemDescription>
        </ItemContent>
        <ItemActions><Button size="sm" variant="outline">Change</Button></ItemActions>
      </>
    ),
  },
});
export const Muted = meta.story({args: {variant: "muted", children: <ItemContent><ItemTitle>Newsletter</ItemTitle></ItemContent>}});
