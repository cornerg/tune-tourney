import { Link } from "@tanstack/react-router";
import TTCard from "../../primitives/TTCard.tsx";
import React from "react";
import { cn } from "../../../utils/styleUtils.ts";
import { PiMusicNotes, PiMusicNotesPlus } from "react-icons/pi";

interface ContentProps {
  children?: React.ReactNode;
  className?: string;
}
function Content({ children, className }: ContentProps) {
  return (
    <TTCard
      column
      className={cn(
        "justify-center items-center p-4 h-20 border-dashed",
        className,
      )}
    >
      <div className="row w-14 h-14 justify-center items-center shrink-0 grow-0 rounded-full p-1 border-2 border-dashed border-primary-800">
        {children}
      </div>
    </TTCard>
  );
}

interface Props {
  isOrganizer?: boolean;
}
export default function RoundCardBlank({ isOrganizer }: Props) {
  if (isOrganizer) {
    return (
      <Link to="/round/$roundId" params={{ roundId: "new" }}>
        <Content className="opacity-30 hover:opacity-80 transition-opacity">
          <PiMusicNotesPlus size={32} className="w-8 h-8 text-primary-800" />
        </Content>
      </Link>
    );
  } else {
    return (
      <Content className="opacity-25">
        <PiMusicNotes size={32} className="w-8 h-8 text-primary-800" />
      </Content>
    );
  }
}
