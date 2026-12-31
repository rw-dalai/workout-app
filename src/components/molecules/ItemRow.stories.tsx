import {CheckIcon, Trash2Icon} from "lucide-react";
import preview from "../../../.storybook/preview";
import {IconButton} from "@/components/molecules/IconButton";
import {ProgressBar} from "@/components/molecules/ProgressBar";
import {StatusBadge} from "@/components/molecules/StatusBadge";
import {Button} from "@/components/ui/button";
import {ItemRow} from "@/components/molecules/ItemRow";

const meta = preview.meta({
  title: "Molecules/ItemRow",
  component: ItemRow,
  decorators: [Story => <div className="max-w-2xl"><Story/></div>],
  argTypes: {
    title: {control: "text"},
    lead: {control: "text"},
    detail: {control: "text"},
    badge: {control: false},
    actions: {control: false},
    children: {control: false},
  },
});

export const Playground = meta.story({
  args: {
    title: "Tuesday, 07:00 to 07:30",
    detail: "8 Dec 2026",
    actions: (
      <>
        <Button size="sm" className="font-semibold">Mark done</Button>
        <IconButton icon={Trash2Icon} label="Delete" tone="danger" size="sm"/>
      </>
    ),
  },
});
export const TitleOnly = meta.story({args: {title: "Push Ups"}});
export const WithDetail = meta.story({args: {title: "Monday, 07:00 to 07:30", detail: <>7 Dec 2026<StatusBadge label="Done" tone="success"/></>}});
export const WithLead = meta.story({args: {title: "Push Ups", lead: "07:00 to 07:30", actions: <CheckIcon aria-label="Done" className="size-4 text-primary-text"/>}});
export const WithContentBelow = meta.story({
  args: {
    title: "Leg Day",
    badge: <StatusBadge label="MEDIUM" tone="warning"/>,
    actions: <IconButton icon={Trash2Icon} label="Delete" tone="danger"/>,
    children: <ProgressBar value={50} label="Progress"/>,
  },
});
