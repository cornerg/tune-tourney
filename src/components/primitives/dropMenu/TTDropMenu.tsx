import { DropdownMenu } from "radix-ui";
import React from "react";
import { cn } from "../../../utils/styleUtils.ts";
import type { IconType } from "react-icons";
import "../../../styles/dropMenu.css";
import { TTDropMenuOption } from "./TTDropMenuOption.tsx";

export interface TTDropMenuOption {
  label?: string;
  type?: "button" | "label" | "separator";
  icon?: IconType | null | undefined;
  className?: string;
  disabled?: boolean | null | undefined;
  onClick?: React.MouseEventHandler<HTMLDivElement> | undefined;
}

interface Props {
  className?: string;
  style?: React.CSSProperties;
  side?: "top" | "right" | "bottom" | "left" | undefined;
  offset?: number;
  options?: TTDropMenuOption[];
  children?: React.ReactNode;
}
export default function TTDropMenu({
  className,
  style,
  side = "bottom",
  offset = 4,
  options,
  children,
}: Props) {
  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger asChild>{children}</DropdownMenu.Trigger>

      <DropdownMenu.Portal>
        <DropdownMenu.Content
          side={side ?? "bottom"}
          sideOffset={offset ?? 4}
          className={cn(
            "column min-w-55 bg-white rounded-sm p-1 border-2 border-gray-500 z-30",
            className,
          )}
          style={{
            boxShadow: "3px 5px rgba(0, 0, 0, 0.3)",
            animationDuration: "400ms",
            animationTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)",
            willChange: "transform, opacity",
            ...style,
          }}
        >
          {options?.map((option, i) => (
            <TTDropMenuOption key={`option-${i}`} option={option} />
          ))}

          <DropdownMenu.Arrow />
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}
