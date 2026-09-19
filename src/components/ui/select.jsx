"use client";

import * as React from "react";
import { Select as SelectPrimitive } from "@base-ui/react/select";
import { cn } from "cn";
import { ChevronDownIcon, ChevronUpIcon, CheckIcon } from "lucide-react";

const Select = SelectPrimitive.Root;

function SelectGroup({ className, ...props }) {
  return (
    <SelectPrimitive.Group
      data-slot="select-group"
      className={cn("scroll-my-1 p-1", className)}
      {...props}
    />
  );
}

function SelectValue({ className, ...props }) {
  return (
    <SelectPrimitive.Value
      data-slot="select-value"
      className={cn(
        "flex min-w-0 flex-1 items-center truncate text-left",
        className,
      )}
      {...props}
    />
  );
}

function SelectTrigger({ className, size = "default", children, ...props }) {
  return (
    <SelectPrimitive.Trigger
      data-slot="select-trigger"
      data-size={size}
      className={cn(
        /* Layout */
        "flex w-full items-center justify-between gap-2",
        "whitespace-nowrap select-none",

        /* Size */
        "data-[size=default]:h-11",
        "data-[size=sm]:h-9",

        /* Shape */
        "rounded-xl",

        /* Border */
        "border border-gray-200",

        /* Background */
        "bg-white",

        /* Spacing */
        "px-3.5 py-2.5",

        /* Typography */
        "text-sm font-medium text-heading",

        /* Interaction */
        "outline-none shadow-none",
        "transition-all duration-200",
        "hover:border-gray-300",

        /* Focus */
        "focus-visible:border-button/40",
        "focus-visible:ring-4",
        "focus-visible:ring-button/10",
        "focus-visible:ring-offset-0",

        /* Placeholder */
        "data-placeholder:text-gray-400",

        /* Disabled */
        "disabled:cursor-not-allowed",
        "disabled:opacity-50",

        /* Select Value */
        "[&_[data-slot=select-value]]:flex",
        "[&_[data-slot=select-value]]:min-w-0",
        "[&_[data-slot=select-value]]:flex-1",
        "[&_[data-slot=select-value]]:items-center",
        "[&_[data-slot=select-value]]:truncate",

        /* Icons */
        "[&>svg]:pointer-events-none",
        "[&>svg]:size-4",
        "[&>svg]:shrink-0",
        "[&>svg]:text-gray-400",

        className,
      )}
      {...props}
    >
      {children}

      <SelectPrimitive.Icon
        render={
          <ChevronDownIcon className="pointer-events-none size-4 shrink-0 text-gray-400" />
        }
      />
    </SelectPrimitive.Trigger>
  );
}

function SelectContent({
  className,
  children,
  side = "bottom",
  sideOffset = 6,
  align = "start",
  alignOffset = 0,
  alignItemWithTrigger = true,
  ...props
}) {
  return (
    <SelectPrimitive.Portal>
      <SelectPrimitive.Positioner
        side={side}
        sideOffset={sideOffset}
        align={align}
        alignOffset={alignOffset}
        alignItemWithTrigger={alignItemWithTrigger}
        className="isolate z-50"
      >
        <SelectPrimitive.Popup
          data-slot="select-content"
          data-align-trigger={alignItemWithTrigger}
          className={cn(
            /* Position / Size */
            "relative isolate z-50",
            "max-h-(--available-height)",
            "w-(--anchor-width)",
            "min-w-48",

            /* Scroll */
            "overflow-x-hidden overflow-y-auto",

            /* Shape */
            "rounded-xl",

            /* Border */
            "border border-gray-200",

            /* Background */
            "bg-white text-heading",

            /* Spacing */
            "p-1.5",

            /* Shadow */
            "shadow-lg shadow-black/5",
            "ring-1 ring-black/5",

            /* Animation */
            "origin-(--transform-origin)",
            "duration-150",
            "data-open:animate-in",
            "data-open:fade-in-0",
            "data-open:zoom-in-95",
            "data-closed:animate-out",
            "data-closed:fade-out-0",
            "data-closed:zoom-out-95",

            /* Position animations */
            "data-[side=bottom]:slide-in-from-top-2",
            "data-[side=top]:slide-in-from-bottom-2",
            "data-[side=left]:slide-in-from-right-2",
            "data-[side=right]:slide-in-from-left-2",

            className,
          )}
          {...props}
        >
          <SelectScrollUpButton />

          <SelectPrimitive.List>{children}</SelectPrimitive.List>

          <SelectScrollDownButton />
        </SelectPrimitive.Popup>
      </SelectPrimitive.Positioner>
    </SelectPrimitive.Portal>
  );
}

function SelectLabel({ className, ...props }) {
  return (
    <SelectPrimitive.GroupLabel
      data-slot="select-label"
      className={cn(
        "px-2 py-1.5",
        "text-xs font-medium text-gray-500",
        className,
      )}
      {...props}
    />
  );
}

function SelectItem({ className, children, ...props }) {
  return (
    <SelectPrimitive.Item
      data-slot="select-item"
      className={cn(
        /* Layout */
        "relative flex w-full items-center",
        "gap-2",

        /* Size */
        "min-h-10",

        /* Spacing */
        "px-3 py-2",

        /* Shape */
        "rounded-lg",

        /* Typography */
        "text-sm text-heading",

        /* Interaction */
        "cursor-pointer",
        "select-none outline-none",
        "transition-colors",

        /* Hover / Focus */
        "hover:bg-gray-50",
        "focus:bg-gray-100",

        /* Disabled */
        "data-disabled:pointer-events-none",
        "data-disabled:opacity-50",

        /* Icons */
        "[&_svg]:pointer-events-none",
        "[&_svg]:size-4",
        "[&_svg]:shrink-0",

        className,
      )}
      {...props}
    >
      <SelectPrimitive.ItemText className="flex min-w-0 flex-1 truncate">
        {children}
      </SelectPrimitive.ItemText>

      <SelectPrimitive.ItemIndicator
        render={
          <span className="absolute right-3 flex size-4 items-center justify-center text-button">
            <CheckIcon className="size-4" />
          </span>
        }
      />
    </SelectPrimitive.Item>
  );
}

function SelectSeparator({ className, ...props }) {
  return (
    <SelectPrimitive.Separator
      data-slot="select-separator"
      className={cn(
        "pointer-events-none -mx-1 my-1 h-px bg-gray-100",
        className,
      )}
      {...props}
    />
  );
}

function SelectScrollUpButton({ className, ...props }) {
  return (
    <SelectPrimitive.ScrollUpArrow
      data-slot="select-scroll-up-button"
      className={cn(
        "flex w-full cursor-default items-center justify-center",
        "bg-white py-1",
        "[&>svg]:size-4",
        className,
      )}
      {...props}
    >
      <ChevronUpIcon className="size-4 text-gray-400" />
    </SelectPrimitive.ScrollUpArrow>
  );
}

function SelectScrollDownButton({ className, ...props }) {
  return (
    <SelectPrimitive.ScrollDownArrow
      data-slot="select-scroll-down-button"
      className={cn(
        "flex w-full cursor-default items-center justify-center",
        "bg-white py-1",
        "[&>svg]:size-4",
        className,
      )}
      {...props}
    >
      <ChevronDownIcon className="size-4 text-gray-400" />
    </SelectPrimitive.ScrollDownArrow>
  );
}

export {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectScrollDownButton,
  SelectScrollUpButton,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
};
