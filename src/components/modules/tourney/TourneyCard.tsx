import type { Tourney } from "../../../models/types/tables.ts";
import TTCard from "../../primitives/TTCard.tsx";
import { Link } from "@tanstack/react-router";
import React from "react";
import { useRounds } from "../../../api/queries/round/fetchRounds.ts";
import { day, hour, minute, week } from "../../../utils/timeUtils.ts";

const now = Date.now();

interface Props {
  tourney: Tourney;
}
export default function TourneyCard({ tourney }: Props) {
  const { data: allRounds } = useRounds();

  const rounds = React.useMemo(() => {
    if (!allRounds?.length) return [];
    return allRounds
      .filter((r) => r.tourney_id === tourney.id)
      .sort((a, b) => {
        const valA = new Date(a.updated_at ?? a.created_at ?? 0)?.getTime();
        const valB = new Date(b.updated_at ?? b.created_at ?? 0)?.getTime();
        return valB - valA;
      });
  }, [allRounds, tourney.id]);

  const updatedString = React.useMemo(() => {
    const updated = new Date(
      rounds?.[0]?.updated_at ?? rounds?.[0]?.created_at ?? tourney.created_at,
    );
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
  }, [rounds, tourney]);

  return (
    <Link
      to="/tourney/$tourneyId"
      params={{ tourneyId: tourney.id }}
      from="/tourney/$tourneyId"
    >
      <TTCard
        column
        className="min-h-20 hover:border-primary cursor-pointer gap-1"
      >
        <div className="row w-full justify-between gap-4">
          <h3>{tourney.title}</h3>

          <p className="text-right text-sm leading-[1.15] -mt-0.5 text-gray-500 whitespace-pre-wrap">
            Updated
            <br />
            {updatedString}
          </p>
        </div>

        <p>{tourney.description}</p>

        <div className="row w-full justify-between items-end gap-4">
          <p className="text-sm font-medium text-gray-700">
            Last round: {rounds?.[0]?.title ?? "-"}
          </p>

          <p className="text-sm font-medium text-gray-700 text-right">
            Rounds: {tourney.round_count}
          </p>
        </div>
      </TTCard>
    </Link>
  );
}
