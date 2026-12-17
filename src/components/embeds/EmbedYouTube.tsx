import React from "react";
import { cn } from "../../utils/styleUtils.ts";

type Props = {
  embedId: string;
  width?: number;
  height?: number;
} & Omit<React.HTMLProps<HTMLDivElement>, "width" | "height">;

export default function EmbedYouTube({
  embedId,
  className,
  width = 288,
  height = 162,
  ...props
}: Props) {
  return (
    <div
      className={cn(
        `relative rounded-md border-2 border-primary-800 overflow-hidden shrink-0`,
        className,
      )}
      style={{ width: `${width + 4}px`, height: `${height + 4}px` }}
      {...props}
    >
      <iframe
        className="absolute top-0 left-0"
        width={width.toString()}
        height={height.toString()}
        src={`https://www.youtube.com/embed/${embedId}`}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        title="Embedded youtube"
        referrerPolicy="strict-origin-when-cross-origin"
      />
    </div>
  );
}
