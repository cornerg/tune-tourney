import * as React from "react";
import { cn } from "../../utils/styleUtils.ts";

export default function TTInput({
  className,
  style,
  placeholder,
  value,
  ...props
}: React.HTMLProps<HTMLInputElement>) {
  const [isHovered, setIsHovered] = React.useState<boolean>(false);
  const [isFocused, setIsFocused] = React.useState<boolean>(false);

  const inputRef = React.useRef<HTMLInputElement>(null);
  const areListenersSet = React.useRef<boolean>(false);

  React.useEffect(() => {
    if (!areListenersSet.current && inputRef.current) {
      areListenersSet.current = true;
      inputRef.current.addEventListener("mouseenter", () => setIsHovered(true));
      inputRef.current.addEventListener("mouseleave", () =>
        setIsHovered(false),
      );
      inputRef.current.addEventListener("focus", () => setIsFocused(true));
      inputRef.current.addEventListener("blur", () => setIsFocused(false));
    }
  }, []);

  const shadowColor = React.useMemo(() => {
    if (isFocused) return "#1C75BC4D";
    if (isHovered) return "#2A5C834D";
    return "#0000004D";
  }, [isFocused, isHovered]);

  return (
    <input
      ref={inputRef}
      className={cn(
        "min-h-10 px-2 py-1 text-gray-600 rounded-md border-2 border-b-3 border-primary-800 hover:border-primary-600 focus:border-primary-500 outline-none bg-background focus:bg-white transition-colors placeholder:text-gray-400/80 placeholder:italic",
        className,
      )}
      value={value}
      style={{
        boxShadow: `2px 3px ${shadowColor}`,
        transition: "box-shadow 150ms ease",
        ...style,
      }}
      placeholder={placeholder}
      {...props}
    />
  );
}
