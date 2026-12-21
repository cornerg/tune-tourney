import { DropdownMenu } from "radix-ui";
import type { TTDropMenuOption } from "./TTDropMenu.tsx";
import { cn } from "../../../utils/styleUtils.ts";

export function TTDropMenuButton({ option }: { option: TTDropMenuOption }) {
  return (
    <DropdownMenu.Item
      key={option.label}
      disabled={option.disabled ?? false}
      aria-disabled={option.disabled ?? false}
      className={cn(
        "relative row w-full h-6 shrink-0 justify-between items-center flex-nowrap py-0 px-1 gap-2 text-base text-gray-800 select-none outline-none transition-colors",
        {
          "hover:text-primary-600 cursor-pointer": !option.disabled,
          "opacity-50 cursor-not-allowed pointer-events-none":
            !!option.disabled,
        },
        option.className,
      )}
      onClick={option.onClick}
    >
      {option.label}
      {!!option.icon &&
        option.icon({
          size: 18,
          className: "w-4.5 h-4.5 shrink-0 text-inherit",
        })}
    </DropdownMenu.Item>
  );
}

export function TTDropMenuLabel({ option }: { option: TTDropMenuOption }) {
  return (
    <DropdownMenu.Item
      key={option.label}
      disabled={option.disabled ?? false}
      aria-disabled={option.disabled ?? false}
      className={cn(
        "relative row w-full h-6 shrink-0 justify-center items-center flex-nowrap py-0 px-1 gap-2 text-sm font-bold text-gray-900 select-none outline-none transition-colors",
        {
          "hover:text-primary-600 cursor-pointer":
            !option.disabled && !!option.onClick,
          "opacity-50 cursor-not-allowed pointer-events-none":
            !!option.disabled,
        },
        option.className,
      )}
      onClick={option.onClick}
    >
      {option.label}
      {!!option.icon &&
        option.icon({
          size: 18,
          className: "w-4.5 h-4.5 shrink-0 text-inherit",
        })}
    </DropdownMenu.Item>
  );
}

export function TTDropMenuSeparator({ option }: { option: TTDropMenuOption }) {
  return (
    <DropdownMenu.Separator
      className={cn("h-px bg-gray-600 m-1", option.className)}
    />
  );
}

export function TTDropMenuOption({ option }: { option: TTDropMenuOption }) {
  if (option.type === "label") {
    return <TTDropMenuLabel option={option} />;
  }

  if (option.type === "separator") {
    return <TTDropMenuSeparator option={option} />;
  }

  return <TTDropMenuButton option={option} />;
}
