/**
 * Theme dropdown (Light, Dark, System) with a "Theme" placeholder.
 * Accepts options, value and onChange props but ignores them: the items are hard-coded and unbound.
 * Imports the shadcn select primitives from components/ui/select.
 */

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const SelectFilter = ({ options, value, onChange }: any) => {
  return (
    <Select>
      <SelectTrigger className="w-[180px] dark:text-white/50 p-2.5 h-6 border border-gray-300 rounded-md dark:border-white/20">
        <SelectValue placeholder="Theme" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="light">Light</SelectItem>
        <SelectItem value="dark">Dark</SelectItem>
        <SelectItem value="system">System</SelectItem>
      </SelectContent>
    </Select>
  );
};

export default SelectFilter;
