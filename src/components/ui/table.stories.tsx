import preview from "../../../.storybook/preview";
import {Badge} from "@/components/ui/badge";
import {Table, TableBody, TableCell, TableHead, TableHeader, TableRow} from "@/components/ui/table";

/** Zeilen und Spalten. Was in den Zellen steht, baut ihr im Feature. */
const meta = preview.meta({
  title: "Atoms/Table",
  component: Table,
  decorators: [Story => <div className="max-w-2xl"><Story/></div>],
  argTypes: {children: {control: false}},
});

export const Playground = meta.story({
  args: {
    children: (
      <>
        <TableHeader>
          <TableRow><TableHead>Name</TableHead><TableHead>Email</TableHead><TableHead>Role</TableHead></TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell className="font-medium">Alex Berger</TableCell>
            <TableCell className="text-muted-foreground">alex@example.com</TableCell>
            <TableCell><Badge variant="secondary">USER</Badge></TableCell>
          </TableRow>
          <TableRow>
            <TableCell className="font-medium">Sam Admin</TableCell>
            <TableCell className="text-muted-foreground">sam@example.com</TableCell>
            <TableCell><Badge>ADMIN</Badge></TableCell>
          </TableRow>
        </TableBody>
      </>
    ),
  },
});
