import React from "react";
import { Dialog, VisuallyHidden } from "radix-ui";
import { MdClose } from "react-icons/md";
import { useBreakpoints } from "../../hooks/useBreakpoints.ts";
import { cn } from "../../utils/styleUtils.ts";

export type DialogSubtitleColor = "primary" | "attention" | "body";

type Props = {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  title?: string | undefined;
  width?: number | string | undefined;
  allowClose?: boolean;
  dialogLayer?: number;
  className?: string | undefined;
  style?: React.CSSProperties | undefined;
  children: React.ReactNode;
};
export default function TTDialog({
  isOpen,
  onOpenChange,
  title,
  width = "32rem",
  allowClose = true,
  dialogLayer = 0,
  className,
  style,
  children,
}: Props) {
  const { isMobile } = useBreakpoints();

  const handleClickOut = React.useCallback(
    (event: Event) => {
      if (!allowClose) {
        event.preventDefault();
        event.stopPropagation();
      }
    },
    [allowClose],
  );

  return (
    <Dialog.Root open={isOpen} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay
          className="bg-gray-800/30 fixed inset-0 backdrop-blur-xs"
          style={{ zIndex: 39 + dialogLayer * 2 }}
        />
        <Dialog.Content
          aria-describedby={undefined}
          onEscapeKeyDown={handleClickOut}
          onPointerDownOutside={handleClickOut}
          className={cn(
            "fixed column min-h-32 top-[50%] left-[50%] bg-white rounded-lg focus:outline-none overflow-auto",
            {
              "p-4 pt-3": !isMobile,
              "p-2": isMobile,
            },
            className,
          )}
          style={{
            width: "calc(100vw - 8px)",
            maxWidth: width,
            maxHeight: "calc(100vh - 8px)",
            transform: "translate(-50%, -50%)",
            zIndex: 40 + dialogLayer * 2,
            boxShadow: "3px 5px rgba(0, 0, 0, 0.3)",
            ...style,
          }}
        >
          {allowClose && (
            <Dialog.Close
              className="group absolute top-0 right-0 row w-10 h-10 pl-2 pb-2 justify-start items-end cursor-pointer outline-none"
              onClick={() => onOpenChange(false)}
            >
              <MdClose
                size={22}
                className="w-6 h-6 text-gray-600 group-hover:text-red-600 transition-colors"
              />
            </Dialog.Close>
          )}

          {!!title && (
            <div
              className={cn("column w-full", {
                "gap-0": !isMobile,
                "gap-2": isMobile,
              })}
            >
              <Dialog.Title className="text-2xl font-bold text-primary leading-tight w-full flex-1 mb-2">
                {title ?? "Dialog"}
              </Dialog.Title>
            </div>
          )}

          {!title && (
            <VisuallyHidden.Root asChild>
              <Dialog.Title>Untitled Dialog</Dialog.Title>
            </VisuallyHidden.Root>
          )}

          {children}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
