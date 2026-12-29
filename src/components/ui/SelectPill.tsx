import React from "react";
import { Dropdown } from "./Dropdown.tsx";
import { Icon } from "./Icon.tsx";

interface TaskPillProps {
  id: string;
  label: string;
  icon?: React.ComponentProps<typeof Icon>["name"];
  isActive?: boolean;
  children: React.ReactNode;
}

export const TaskPill = ({
  id,
  label,
  icon,
  children,
}: TaskPillProps) => {
  return (
    <Dropdown
      id={id}
      triggerClassName="cursor-pointer outline-none"
      dropdownClassName="absolute top-full left-0 mt-2 min-w-[180px] border border-app-border rounded-lg bg-app-input-bg shadow-lg p-1.5"
      trigger={
        <span
          className={`inline-flex items-center gap-1.5 border rounded-md px-2 py-1 text-sm transition-colors border-app-border`}
        >
          {icon && <Icon name={icon} className="size-3.5" />}
          <span>{label}</span>
        </span>
      }
    >
      {children}
    </Dropdown>
  );
};