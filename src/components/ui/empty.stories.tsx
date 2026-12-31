import preview from "../../../.storybook/preview";
import {Empty, EmptyDescription, EmptyHeader, EmptyTitle} from "@/components/ui/empty";

/** Platz für eine Meldung, wenn es nichts zu zeigen gibt. Mit festem Aufbau ist er der EmptyState. */
const meta = preview.meta({
  title: "Atoms/Empty",
  decorators: [Story => <div className="max-w-sm"><Story/></div>],
  component: Empty,
  argTypes: {children: {control: false}},
});

export const Playground = meta.story({
  args: {
    children: (
      <EmptyHeader>
        <EmptyTitle>No messages</EmptyTitle>
        <EmptyDescription>New ones appear here.</EmptyDescription>
      </EmptyHeader>
    ),
  },
});
