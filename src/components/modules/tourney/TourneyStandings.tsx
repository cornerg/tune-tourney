import { useStandings } from "../../../api/queries/standings/fetchStandings.ts";
import React from "react";
import StandingsAvatar from "./StandingsAvatar.tsx";

interface Props {
  tourneyId: string;
}
export default function TourneyStandings({ tourneyId }: Props) {
  const { data: standings } = useStandings(tourneyId);

  const sortedStandings = React.useMemo(() => {
    if (!standings?.length) return [];
    return standings.sort((a, b) => b.score - a.score);
  }, [standings]);

  return (
    <div className="column w-full gap-1">
      <p className="text-base font-medium text-primary">Standings</p>

      <div className="row w-full min-h-8 flex-1 gap-1 flex-wrap">
        {sortedStandings.map((score, i) => {
          return (
            <StandingsAvatar key={score.user.id ?? `sore-${i}`} score={score} />
          );
        })}
      </div>
    </div>
  );
}
