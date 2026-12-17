import React from "react";
import { cn } from "../../utils/styleUtils.ts";
import type { Property } from "csstype";

interface Props extends React.HTMLAttributes<HTMLDivElement> {
  direction?: Property.FlexDirection;
}
export default function TTCard({
  className,
  children,
  direction = "column",
  style,
  ...props
}: Props) {
  return (
    <div
      className={cn(
        "flex gap-4 p-2 bg-white border-2 border-primary-800 rounded-md",
        className,
      )}
      style={{ flexDirection: direction, ...style }}
      {...props}
    >
      {children}
    </div>
  );
}
