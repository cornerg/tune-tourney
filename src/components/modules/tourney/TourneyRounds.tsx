import type { Round } from "../../../models/types/tables.ts";
import React from "react";
import TourneyRoundSection from "./TourneyRoundSection.tsx";
import TTButton from "../../primitives/TTButton.tsx";
import { Link } from "@tanstack/react-router";

interface RoundTypes {
  pending: Round[];
  active: Round[];
  completed: Round[];
}

interface Props {
  allRounds: Round[];
  remaining: number;
  isOrganizer?: boolean;
}
export default function TourneyRounds({
  allRounds,
  remaining,
  isOrganizer,
}: Props) {
  const rounds = React.useMemo(() => {
    const lists: RoundTypes = { pending: [], active: [], completed: [] };
    for (const round of [...(allRounds ?? [])]) {
      if (round.status < 1) {
        lists.pending.push(round);
      } else if (round.status > 2) {
        lists.completed.push(round);
      } else {
        lists.active.push(round);
      }
    }
    return lists;
  }, [allRounds]);

  return (
    <div className="column w-full gap-3">
      <div className="row w-full justify-between gap-4">
        <h2>Rounds</h2>

        {isOrganizer && remaining > 0 && (
          <Link
            to="/round/$roundId"
            params={{ roundId: "new" }}
            from="/tourney/$tourneyId"
            disabled={!!rounds.active?.length}
          >
            <TTButton className="w-30" disabled={!!rounds.active?.length}>
              NEW ROUND
            </TTButton>
          </Link>
        )}
      </div>

      <div className="column w-full gap-4">
        {rounds.active.length > 0 && (
          <TourneyRoundSection
            type="active"
            rounds={rounds.active}
            isOrganizer={isOrganizer}
            openOnLoad
          />
        )}

        {rounds.pending.length > 0 && (
          <TourneyRoundSection
            type="pending"
            rounds={rounds.pending}
            isOrganizer={isOrganizer}
            openOnLoad={rounds.active.length <= 0}
          />
        )}

        {rounds.completed.length > 0 && (
          <TourneyRoundSection
            type="completed"
            rounds={rounds.completed}
            isOrganizer={isOrganizer}
            openOnLoad={rounds.active.length <= 0 && rounds.pending.length <= 0}
          />
        )}

        {remaining > 0 && (
          <TourneyRoundSection
            type="blank"
            rounds={remaining}
            isOrganizer={isOrganizer}
            openOnLoad={
              rounds.active.length <= 0 &&
              rounds.pending.length <= 0 &&
              rounds.completed.length <= 0
            }
          />
        )}
      </div>
    </div>
  );
}
