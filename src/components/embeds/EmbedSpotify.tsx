import React from "react";
import { cn } from "../../utils/styleUtils.ts";

type Props = {
  embedId: string;
  width?: number;
  height?: number;
} & Omit<React.HTMLProps<HTMLDivElement>, "width" | "height">;

export default function EmbedSpotify({
  embedId,
  width = 288,
  height = 152,
  className,
  ...props
}: Props) {
  return (
    <div
      className={cn(
        `relative rounded-[14px] border-2 border-primary-800 overflow-hidden shrink-0`,
        className,
      )}
      style={{ width: `${width + 4}px`, height: `${height + 4}px` }}
      {...props}
    >
      <iframe
        data-testid="embed-iframe"
        src={`https://open.spotify.com/embed/track/${embedId}?utm_source=generator`}
        width={width.toString()}
        height={height.toString()}
        allowFullScreen
        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
        loading="lazy"
      ></iframe>
    </div>
  );
}
