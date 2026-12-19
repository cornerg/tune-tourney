import type { ToastItem } from "../../../models/types/ToastItem.ts";
import React from "react";
import { useToast } from "../../../state/stores/toastStore.ts";
import { MdClose } from "react-icons/md";
import { cn } from "../../../utils/styleUtils.ts";

interface Props {
  sourceToast: ToastItem;
  style?: React.CSSProperties;
  isNew?: boolean;
}
export default function TTToast({ sourceToast, style, isNew }: Props) {
  const [toast, setToast] = React.useState<ToastItem>({ ...sourceToast });
  const [isPaused, setIsPaused] = React.useState<boolean>(false);
  const [lastResumedAt, setLastResumedAt] = React.useState<number | null>(null);
  const [totalElapsedTime, setTotalElapsedTime] = React.useState<number>(0);

  const { hideToast } = useToast();

  const { title, message, type, id } = React.useMemo(() => toast, [toast]);

  const typeClasses = React.useMemo(() => {
    switch (type) {
      case "success":
        return {
          toast: "bg-green-700 text-white",
          bar: "bg-green-200",
        };
      case "warning":
        return {
          toast: "bg-amber-400 text-amber-900",
          bar: "bg-amber-700",
        };
      case "error":
        return {
          toast: "bg-red-700 text-white",
          bar: "bg-red-200",
        };
      default:
        return {
          toast: "bg-primary-600 text-white",
          bar: "bg-primary-200",
        };
    }
  }, [type]);

  const toastStyles = React.useMemo(() => {
    let bottom = style?.bottom;
    if (isNew) {
      bottom = "-128px";
    }
    const otherStyles = { ...style };
    delete otherStyles.bottom;
    return { ...otherStyles, bottom };
  }, [style, isNew]);

  const handleMouseEnter = React.useCallback(
    (event: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
      event.preventDefault();
      if (toast.timeoutId) {
        window.clearTimeout(toast.timeoutId);
        setIsPaused(true);
        const elapsedTime = Date.now() - (lastResumedAt ?? toast.created);
        setTotalElapsedTime(
          Math.min((totalElapsedTime ?? 0) + elapsedTime, toast.duration - 20),
        );
        setToast({ ...toast, timeoutId: undefined });
      }
    },
    [lastResumedAt, toast, totalElapsedTime],
  );

  const handleMouseLeave = React.useCallback(
    (event: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
      event.preventDefault();
      if (totalElapsedTime) {
        setIsPaused(false);
        const timeoutId = window.setTimeout(
          () => hideToast(toast.id),
          Math.max(toast.duration - totalElapsedTime, 20),
        );
        setLastResumedAt(Date.now());
        setToast({ ...toast, timeoutId });
      }
    },
    [hideToast, toast, totalElapsedTime],
  );

  return (
    <div
      className={cn(
        "absolute column w-full max-w-82 min-h-18 p-2 gap-px rounded-xl overflow-hidden",
        typeClasses.toast,
      )}
      style={{
        ...toastStyles,
        boxShadow: "3px 5px rgba(0, 0, 0, 0.3)",
        transition: "bottom 200ms ease",
      }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {title && (
        <p className="text-inherit text-sm font-bold font-mono w-full pr-6">
          {title}
        </p>
      )}
      {message && <p className="text-inherit text-xs font-medium">{message}</p>}

      <div
        className="absolute row top-0 right-0 w-5 h-5 pt-1 pr-1 z-3 text-inherit cursor-pointer"
        onClick={() => hideToast(id)}
      >
        <MdClose size={16} className="w-4 h-4 text-inherit" />
      </div>

      <div
        className={cn("absolute h-0.75 bottom-0 left-0", typeClasses.bar)}
        style={{
          transition: `width ${Math.max(toast.duration - totalElapsedTime - 20, 0)}ms linear`,
          width: isPaused
            ? `${Math.round((totalElapsedTime / toast.duration) * 100)}%`
            : isNew
              ? "0%"
              : "100%",
        }}
      />
    </div>
  );
}
