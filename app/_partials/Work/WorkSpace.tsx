'use client';

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover";
import { Command, CommandInput, CommandList, CommandEmpty, CommandGroup, CommandItem } from "@/components/ui/command";
import { ChevronsUpDown, Check } from "lucide-react";
import React from "react";

const statusOptions = [
  { value: "open", label: "Open" },
  { value: "closed", label: "Closed" },
  { value: "ongoing", label: "Ongoing" },
];

const categoryOptions = [
  { value: "development", label: "Development" },
  { value: "design", label: "Design" },
];

function Combobox({ options, placeholder }) {
  const [open, setOpen] = React.useState(false);
  const [value, setValue] = React.useState("");

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className="w-full justify-between bg-[#18181b] text-white"
        >
          {value
            ? options.find((option) => option.value === value)?.label
            : placeholder}
          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-full p-0">
        <Command>
          <CommandInput placeholder={`Search ${placeholder}...`} />
          <CommandList>
            <CommandEmpty>No options found.</CommandEmpty>
            <CommandGroup>
              {options.map((option) => (
                <CommandItem
                  key={option.value}
                  value={option.value}
                  onSelect={(currentValue) => {
                    setValue(currentValue === value ? "" : currentValue);
                    setOpen(false);
                  }}
                >
                  <Check
                    className={`mr-2 h-4 w-4 ${value === option.value ? "opacity-100" : "opacity-0"}`}
                  />
                  {option.label}
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}

const WorkSpace = () => {
  return (
    <div>
      <Card>
        <CardHeader>
          <CardTitle>Your Workspace</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex  space-x-4 mb-4">
            <Combobox options={statusOptions} placeholder="All Bounty" />
            <Combobox options={categoryOptions} placeholder="Category" />
          </div>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Task</TableHead>
                <TableHead>Reward</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {tasks.map((task) => (
                <TableRow key={task.id}>
                  <TableCell>{task.title}</TableCell>
                  <TableCell>{task.reward}</TableCell>
                  <TableCell className={task.statusColor}>{task.status}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

const tasks = [
  { id: 1, title: "Python Developer to Build RAG Pipeline on Top of LightRAG (GraphRAG Library)", reward: "300coins", status: "Done", statusColor: "text-green-500" },
  { id: 2, title: "iOS SwiftUI app similar to Instagram / iOS Camera app (Swift)", reward: "200coins", status: "Ongoing", statusColor: "text-blue-500" },
  { id: 3, title: "Blockchain Developer e-commerce ecosystem (Agree on price afterwards)", reward: "800coins", status: "Ongoing", statusColor: "text-blue-500" },
  { id: 4, title: "AI-Powered eCommerce Platform", reward: "500coins", status: "Done", statusColor: "text-green-500" },
  { id: 5, title: "Custom Mobile App Development", reward: "100coins", status: "Applyment", statusColor: "text-yellow-500" },
  { id: 6, title: "Looking for experienced blockchain developers.", reward: "700coins", status: "Rejected", statusColor: "text-red-500" },
];

export default WorkSpace;

