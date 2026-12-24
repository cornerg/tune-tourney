import type { TourneyUserWithUser } from "../../../models/types/tableJoins.ts";
import type { Round, Submission, Vote } from "../../../models/types/tables.ts";
import { useBreakpoints } from "../../../hooks/useBreakpoints.ts";
import { cn } from "../../../utils/styleUtils.ts";
import React from "react";
import RoundUserAvatar from "./RoundUserAvatar.tsx";
import {
  roundStatusClosed,
  roundStatusPending,
  roundStatusSubmitting,
  roundStatusVoting,
} from "../../../models/types/RoundStatus.ts";

interface MemberLists {
  submitted: TourneyUserWithUser[];
  pending: TourneyUserWithUser[];
}

interface Props {
  round: Round;
  allMembers: TourneyUserWithUser[] | null | undefined;
  submissions: Submission[];
  votes: Vote[];
}
export default function RoundView({
  round,
  allMembers,
  submissions,
  votes,
}: Props) {
  const { isMobile } = useBreakpoints();

  const members = React.useMemo(() => {
    const lists: MemberLists = { submitted: [], pending: [] };
    if (!allMembers?.length) {
      return lists;
    }
    for (const member of allMembers) {
      if (round.status === roundStatusSubmitting.number) {
        if (submissions?.find((sub) => sub.user_id === member.user_id?.id)) {
          lists.submitted.push({ ...member });
        } else {
          lists.pending.push({ ...member });
        }
      } else if (round.status === roundStatusVoting.number) {
        if (votes?.find((vote) => vote.user_id === member.user_id?.id)) {
          lists.submitted.push({ ...member });
        } else {
          lists.pending.push({ ...member });
        }
      } else {
        lists.submitted.push({ ...member });
      }
    }
    return lists;
  }, [allMembers, round.status, submissions, votes]);

  return (
    <div className={cn("column w-full gap-4 pb-4", { "pl-2 pr-3": !isMobile })}>
      <p className="w-full">{round.description}</p>

      <div className="row w-full gap-4">
        <div className="column w-full flex-1 min-w-3xs">
          <h4>
            {round.status === roundStatusSubmitting.number
              ? "Submitted"
              : round.status === roundStatusVoting.number
                ? "Voted"
                : "Participants"}
          </h4>

          <div className="row w-full min-h-8 flex-1 gap-1 flex-wrap">
            {(members.submitted?.length ?? 0) <= 0 && (
              <div className="w-8 h-8 shrink-0 grow-0 rounded-full border-3 border-dashed border-gray-200" />
            )}

            {members.submitted?.map((tourneyUser) => {
              return (
                <RoundUserAvatar
                  key={tourneyUser.id}
                  tourneyUser={tourneyUser}
                />
              );
            })}
          </div>
        </div>

        {round.status > roundStatusPending.number &&
          round.status < roundStatusClosed.number && (
            <div className="column w-full flex-1 min-w-3xs">
              <h4>Pending</h4>

              <div className="row w-full min-h-8 flex-1 gap-1 flex-wrap">
                {(members.pending?.length ?? 0) <= 0 && (
                  <div className="w-8 h-8 shrink-0 grow-0 rounded-full border-3 border-dashed border-gray-200" />
                )}

                {members.pending?.map((tourneyUser) => {
                  return (
                    <RoundUserAvatar
                      key={tourneyUser.id}
                      tourneyUser={tourneyUser}
                    />
                  );
                })}
              </div>
            </div>
          )}
      </div>
    </div>
  );
}
