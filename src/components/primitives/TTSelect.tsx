import { Select } from "radix-ui";
import React from "react";
import { FaChevronUp, FaChevronDown } from "react-icons/fa";
import { cn } from "../../utils/styleUtils.ts";

export interface TTSelectItem {
  value?: string;
  label?: string;
}

interface Props {
  items: TTSelectItem[];
  value?: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
  style?: React.CSSProperties;
  id?: string;
}
export default function TTSelect({
  items,
  value,
  onChange,
  placeholder,
  className,
  style,
  id,
}: Props) {
  const [isHovered, setIsHovered] = React.useState<boolean>(false);
  const [isFocused, setIsFocused] = React.useState<boolean>(false);
  const [lastMousedOver, setLastMousedOver] = React.useState<string>("");

  const selectRef = React.useRef<HTMLButtonElement>(null);
  const areListenersSet = React.useRef<boolean>(false);

  React.useEffect(() => {
    if (!areListenersSet.current && selectRef.current) {
      areListenersSet.current = true;
      selectRef.current.addEventListener("mouseenter", () =>
        setIsHovered(true),
      );
      selectRef.current.addEventListener("mouseleave", () =>
        setIsHovered(false),
      );
    }
  }, []);

  const shadowColor = React.useMemo(() => {
    if (isFocused) return "#1C75BC4D";
    if (isHovered) return "#2A5C834D";
    return "#0000004D";
  }, [isFocused, isHovered]);

  const handleChange = React.useCallback(
    (value: string) => {
      // This select has a known bug where onValueChange fires twice, and the onChange event is not provided.
      // If the value provided doesn't match, ignore the function call
      if (value === lastMousedOver) {
        onChange(value);
      }
    },
    [onChange, lastMousedOver],
  );

  return (
    <Select.Root value={value} onValueChange={(value) => handleChange(value)}>
      <Select.Trigger
        id={id}
        ref={selectRef}
        className={cn(
          "group row min-h-10 justify-between items-center px-2 py-1 text-gray-600 rounded-md border-2 border-b-3 border-primary-800 hover:border-primary-600 outline-none bg-background transition-colors",
          {
            "border-primary-500 bg-white": isFocused,
          },
          className,
        )}
        style={{
          boxShadow: `2px 3px ${shadowColor}`,
          transition: "box-shadow 150ms ease",
          ...style,
        }}
      >
        <Select.Value
          placeholder={placeholder ?? "Select..."}
          aria-label={value}
        >
          {value}
        </Select.Value>
        <Select.Icon>
          <FaChevronUp
            className={cn("text-primary-800 group-hover:text-primary-600", {
              "text-primary-500": isFocused,
            })}
            style={{
              transform: `rotate(${isFocused ? "180deg" : "0"})`,
              transition: "transform 150ms ease",
            }}
          />
        </Select.Icon>
      </Select.Trigger>
      <Select.Portal>
        <Select.Content
          onFocus={() => {
            setIsFocused(true);
          }}
          onCloseAutoFocus={() => {
            setIsFocused(false);
          }}
          className="bg-white border-primary-600 border-2 rounded-md -mt-0.5"
          position="popper"
          style={{
            width: "var(--radix-select-trigger-width)",
            maxHeight: "var(--radix-select-content-available-height)",
            boxShadow: "2px 2px #1C75BC4D",
          }}
        >
          <Select.ScrollUpButton className="row justify-center items-center h-6 bg-white text-gray-800">
            <FaChevronUp />
          </Select.ScrollUpButton>
          <Select.Viewport>
            {items.map((item, i) => {
              const key = `item-${i}`;
              return (
                <Select.Item
                  className="row px-2 py-1 text-gray-600 bg-transparent hover:text-black hover:bg-primary-200/50 outline-none cursor-pointer"
                  key={key}
                  value={item.value ?? ""}
                  onMouseEnter={() => setLastMousedOver(item.value ?? "")}
                >
                  {item.label ?? key ?? ""}
                </Select.Item>
              );
            })}
          </Select.Viewport>
          <Select.ScrollDownButton className="row justify-center items-center h-6 bg-white text-gray-800">
            <FaChevronDown />
          </Select.ScrollDownButton>
        </Select.Content>
      </Select.Portal>
    </Select.Root>
  );
}
