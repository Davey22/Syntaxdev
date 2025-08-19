"use client";

import * as React from "react";
import { Check, ChevronsUpDown } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

const statusOptions = [
  { value: "open", label: "Open" },
  { value: "closed", label: "Closed" },
  { value: "ongoing", label: "Ongoing" },
];

const categoryOptions = [
  { value: "html", label: "html" },
  { value: "php", label: "php" },
  { value: "python", label: "python" },
  { value: "react", label: "react" },
  { value: "Laravel", label: "laravel" },
  { value: "typescript", label: "typescript" },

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
                    className={cn(
                      "mr-2 h-4 w-4",
                      value === option.value ? "opacity-100" : "opacity-0"
                    )}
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

const SearchBar = ({ onSearch }) => {
  return (
    <div>
      {/* Desktop UI */}
      <div className="desktop-ui hidden md:flex items-center justify-between mb-6 gap-4">
        <input
          type="text"
          placeholder="Search a bounty"
          className="p-2 rounded-md w-full md:w-1/2 bg-[#18181b] text-white border border-white-50"
        />
        <div className="flex gap-4 w-1/2">
          <Combobox options={statusOptions} placeholder="All Bounty" />
          <Combobox options={categoryOptions} placeholder="Category" />
        </div>
      </div>

      {/* Mobile UI */}
      <div className="mobile-ui flex flex-col gap-4 md:hidden">
        <input
          type="text"
          placeholder="Search a bounty"
          className="p-2 rounded-md bg-[#18181b] text-white border border-white-50"
        />
        <div className="flex gap-4 w-full">
          <Combobox options={statusOptions} placeholder="Open" />
          <Combobox options={categoryOptions} placeholder="Category" />
        </div>
      </div>
    </div>
  );
};

export default SearchBar;
