import type { Tourney, User } from "../../../models/types/tables.ts";
import { useRounds } from "../../../api/queries/round/fetchRounds.ts";
import React from "react";
import {
  roundStatusClosed,
  roundStatusPending,
} from "../../../models/types/RoundStatus.ts";
import RoundCard from "../rounds/RoundCard.tsx";
import TourneyCard from "../tourney/TourneyCard.tsx";
import TTButton from "../../primitives/TTButton.tsx";
import { Link } from "@tanstack/react-router";
import { useBreakpoints } from "../../../hooks/useBreakpoints.ts";
import { MdAdd } from "react-icons/md";
import { cn } from "../../../utils/styleUtils.ts";

interface TourneyLists {
  active: Tourney[];
  inactive: Tourney[];
}

interface Props {
  currentUser: User;
  tourneys: Tourney[];
}
export default function IndexActive({ currentUser, tourneys }: Props) {
  const { isMobile } = useBreakpoints();
  const { data: allRounds } = useRounds();

  const activeRounds = React.useMemo(() => {
    if (!allRounds?.length) return [];
    return allRounds.filter(
      (r) =>
        r.status > roundStatusPending.number &&
        r.status < roundStatusClosed.number,
    );
  }, [allRounds]);

  const tourneyLists = React.useMemo(() => {
    const lists: TourneyLists = {
      active: [],
      inactive: [],
    };
    for (const tourney of tourneys) {
      if (activeRounds.map((r) => r.tourney_id).includes(tourney.id)) {
        lists.active.push(tourney);
      } else {
        lists.inactive.push(tourney);
      }
    }
    return lists;
  }, [tourneys, activeRounds]);

  return (
    <div className="column w-full gap-8">
      <div className="column w-full gap-2">
        <h1>Welcome back, {currentUser.name}!</h1>
        <p>Here's what's been going on.</p>
      </div>

      {!!activeRounds?.length && (
        <>
          <div className="column w-full gap-1.5">
            <h2>Active Rounds</h2>

            <div className="column w-full gap-4">
              {activeRounds.map((round) => {
                return <RoundCard key={round.id} round={round} />;
              })}
            </div>
          </div>

          <div className="w-full h-0.5 bg-gray-500" />
        </>
      )}

      <div className="column w-full gap-6 -mt-2">
        <div className="row w-full justify-between gap-4">
          <h2>Tourneys</h2>

          <Link to="/tourney/$tourneyId" params={{ tourneyId: "new" }} from="/">
            <TTButton className={cn({ "px-1 w-10 min-w-10": isMobile })}>
              {!isMobile && "NEW TOURNEY"}
              {isMobile && (
                <MdAdd size={32} className="w-8 h-8 shrink-0 text-inherit" />
              )}
            </TTButton>
          </Link>
        </div>

        {!!tourneyLists.active.length && (
          <div className="column w-full gap-1.5">
            <h4 className="leading-none">Active Tourneys</h4>

            <div className="column w-full gap-4">
              {tourneyLists.active.map((tourney) => {
                return <TourneyCard key={tourney.id} tourney={tourney} />;
              })}
            </div>
          </div>
        )}

        {!!tourneyLists.inactive.length && (
          <div className="column w-full gap-1.5">
            <h4>{tourneyLists.active.length ? "Other" : "All"} Tourneys</h4>

            <div className="column w-full gap-4">
              {tourneyLists.inactive.map((tourney) => {
                return <TourneyCard key={tourney.id} tourney={tourney} />;
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
