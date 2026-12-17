import * as React from "react";
import { cn } from "../../utils/styleUtils.ts";

interface Props extends React.HTMLAttributes<HTMLButtonElement> {
  disabled?: boolean;
  height?: number;
  buttonType?: "primary" | "secondary" | "red";
}
export default function TTButton({
  buttonType = "primary",
  disabled,
  height,
  className,
  style,
  ...props
}: Props) {
  const [isHovered, setIsHovered] = React.useState<boolean>(false);
  const [isFocused, setIsFocused] = React.useState<boolean>(false);

  const buttonRef = React.useRef<HTMLButtonElement>(null);
  const areListenersSet = React.useRef<boolean>(false);

  React.useEffect(() => {
    if (!areListenersSet.current && buttonRef.current) {
      areListenersSet.current = true;
      buttonRef.current.addEventListener("mouseenter", () =>
        setIsHovered(true),
      );
      buttonRef.current.addEventListener("mouseleave", () => {
        setIsHovered(false);
        setIsFocused(false);
      });
      buttonRef.current.addEventListener("mousedown", () => setIsFocused(true));
      buttonRef.current.addEventListener("mouseup", () => setIsFocused(false));
    }
  }, []);

  const shadowOffset = React.useMemo(() => {
    if (disabled) return "2px";
    if (isFocused) return "2px";
    if (isHovered) return "3px";
    return "4px";
  }, [disabled, isFocused, isHovered]);

  const thickness = React.useMemo(() => {
    if (disabled) return "4px";
    if (isFocused) return "2px";
    if (isHovered) return "3px";
    return "4px";
  }, [disabled, isFocused, isHovered]);

  const topMargin = React.useMemo(() => {
    if (disabled) return 0;
    if (isFocused) return 3;
    if (isHovered) return 1;
    return 0;
  }, [disabled, isFocused, isHovered]);

  return (
    <button
      ref={buttonRef}
      className={cn(
        "row justify-center items-center px-2 py-1 min-h-8 rounded-md border-2 border-b-4 font-bold",
        {
          "bg-primary-500 border-primary-900 border-t-primary-600 border-l-primary-600 text-white":
            buttonType === "primary",
          "bg-white border-gray-400 border-t-gray-300 border-l-gray-300 text-gray-500 font-medium":
            buttonType === "secondary",
          "bg-red-500 border-red-900 border-t-red-600 border-l-red-600 text-white":
            buttonType === "red",
          "cursor-pointer": !disabled,
          "opacity-33": disabled,
        },
        className,
      )}
      style={{
        boxShadow: `2px ${shadowOffset} rgba(0, 0, 0, ${buttonType === "secondary" ? "0.15" : "0.3"})`,
        marginTop: `${topMargin}px`,
        height: `${(height ?? 40) - topMargin}px`,
        borderBottomWidth: thickness,
        ...style,
      }}
      {...props}
    />
  );
}
