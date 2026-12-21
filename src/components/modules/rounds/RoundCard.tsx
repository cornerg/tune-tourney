import type { Round } from "../../../models/types/tables.ts";
import TTCard from "../../primitives/TTCard.tsx";
import React from "react";
import { day, hour, minute, week } from "../../../utils/timeUtils.ts";
import { Link } from "@tanstack/react-router";

const now = Date.now();

interface Props {
  round: Round;
}
export default function RoundCard({ round }: Props) {
  const updatedString = React.useMemo(() => {
    const updated = new Date(round.updated_at);
    const difference = Math.abs(now - updated.getTime());
    if (difference < week) {
      if (difference <= minute) {
        return "a few seconds ago";
      } else if (difference < hour) {
        const minutes = Math.round(difference / minute);
        return `${minutes} minute${minutes === 1 ? "" : "s"} ago`;
      } else if (difference < hour * 48) {
        const hours = Math.round(difference / hour);
        return `${hours} hour${hours === 1 ? "" : "s"} ago`;
      }
      const days = Math.round(difference / day);
      return `${days} day${days === 1 ? "" : "s"} ago`;
    }
    return updated.toLocaleDateString();
  }, [round]);

  return (
    <Link
      to="/round/$roundId"
      params={{ roundId: round.id }}
      from="/tourney/$tourneyId"
    >
      <TTCard
        column
        className="min-h-20 hover:border-primary cursor-pointer gap-1"
      >
        <div className="row w-full justify-between gap-4">
          <h3>{round.title}</h3>

          <p className="text-right text-sm leading-[1.15] -mt-0.5 text-gray-500 whitespace-pre-wrap">
            Updated
            <br />
            {updatedString}
          </p>
        </div>

        <p>{round.description}</p>
      </TTCard>
    </Link>
  );
}
