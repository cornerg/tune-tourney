import { cn } from "../../utils/styleUtils.ts";
import TTInput from "./TTInput.tsx";
import React from "react";
import { MdErrorOutline } from "react-icons/md";
import { FaSpotify, FaYoutube } from "react-icons/fa";
import type { MusicPlatformKey } from "../../models/types/MusicPlatform.ts";

const iconClassNames = "absolute right-2 top-1";

type Props = Omit<React.HTMLAttributes<HTMLDivElement>, "value"> & {
  url: string;
  setUrl: (value: string) => void;
  updateId: (url: string) => void;
  platform: MusicPlatformKey | undefined;
  error?: string | undefined;
};
export default function MediaUrlInput({
  url,
  setUrl,
  updateId,
  platform,
  error,
  className,
  ...props
}: Props) {
  const urlChangeTimeout = React.useRef<number>(-1);

  // If the input is deselected, cancel the change confirmation timer and handle it right away
  const handleUrlBlur = React.useCallback(
    (event: React.FocusEvent<HTMLInputElement>) => {
      if (urlChangeTimeout.current >= 0) {
        clearTimeout(urlChangeTimeout.current);
        urlChangeTimeout.current = -1;
      }
      updateId(event.target.value);
      event.currentTarget.blur();
    },
    [updateId],
  );

  // Whenever the entered value of the URL input changes, set a timer. If the value isn't changed in that time, the value will be handled
  const handleUrlChange = React.useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      setUrl(event.target.value);
      if (urlChangeTimeout.current >= 0) {
        clearTimeout(urlChangeTimeout.current);
      }
      if (typeof window !== "undefined") {
        urlChangeTimeout.current = window.setTimeout(() => {
          updateId(event.target.value);
          urlChangeTimeout.current = -1;
        }, 3000);
      }
    },
    [setUrl, updateId],
  );

  const platformIcon = React.useCallback(() => {
    if (error) {
      return (
        <MdErrorOutline
          size={22}
          className={cn(iconClassNames, "w-5.5 h-5.5 mt-1.25 text-red-600")}
        />
      );
    } else if (platform === "youtube") {
      return (
        <FaYoutube
          size={32}
          className={cn(iconClassNames, "w-8 h-8 text-[#ff0033]")}
        />
      );
    } else if (platform === "spotify") {
      return (
        <FaSpotify
          size={32}
          className={cn(iconClassNames, "w-8 h-8 text-[#1ed760]")}
        />
      );
    }
  }, [error, platform]);

  return (
    <div className={cn("relative", className)} {...props}>
      <TTInput
        className={cn("w-full flex-1 pr-11", {
          "border-red-600": !!error,
        })}
        value={url ?? ""}
        onChange={handleUrlChange}
        onBlur={handleUrlBlur}
        placeholder="https://..."
      />

      {platformIcon()}
    </div>
  );
}
