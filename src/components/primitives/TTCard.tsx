import React from "react";
import { cn } from "../../utils/styleUtils.ts";
import type { Property } from "csstype";

interface Props extends React.HTMLAttributes<HTMLDivElement> {
  direction?: Property.FlexDirection;
  column?: boolean;
  row?: boolean;
}
export default function TTCard({
  className,
  children,
  column = true,
  row = false,
  ...props
}: Props) {
  return (
    <div
      className={cn(
        "flex gap-4 p-2 bg-white border-2 border-primary-800 rounded-md",
        {
          "flex-col": column,
          "flex-row": row,
        },
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
