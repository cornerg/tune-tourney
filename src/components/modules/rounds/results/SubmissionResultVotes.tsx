import type { User, Vote } from "../../../../models/types/tables.ts";
import React from "react";
import { FaChevronRight } from "react-icons/fa6";
import { findUser } from "../../../../utils/dataUtils.ts";
import TTAvatar from "../../../primitives/TTAvatar.tsx";
import type { TourneyUserWithUser } from "../../../../models/types/tableJoins.ts";

const EXPAND_DELAY = 500;

interface Props {
  members: TourneyUserWithUser[];
  votes: Vote[] | null | undefined;
}
export default function SubmissionResultVotes({ members, votes }: Props) {
  const [showVotes, setShowVotes] = React.useState<boolean>(false);
  const [isVotesFullyOpen, setIsVotesFullyOpen] =
    React.useState<boolean>(false);

  const sortedVotes = React.useMemo(() => {
    return (votes ?? []).sort((a, b) => (b.score ?? 0) - (a.score ?? 0));
  }, [votes]);

  const toggleVotes = React.useCallback(() => {
    const newState = !showVotes;
    if (newState) {
      setShowVotes(true);
      setTimeout(() => setIsVotesFullyOpen(true), EXPAND_DELAY);
    } else {
      setIsVotesFullyOpen(false);
      setShowVotes(false);
    }
  }, [showVotes]);

  return (
    <div className="column w-full gap-2">
      <div
        className="row w-full items-center gap-2 cursor-pointer"
        onClick={() => toggleVotes()}
      >
        <h4 className="select-none">Votes</h4>

        <FaChevronRight
          size={16}
          className="w-4 h-4 text-gray-600 transition-transform"
          style={{ transform: showVotes ? "rotate(90deg)" : "rotate(0)" }}
        />

        <div
          className="w-full flex-1 h-px bg-gray-500"
          style={{
            maxWidth: showVotes ? "100%" : "0",
            transition: `max-width ${EXPAND_DELAY}ms ease`,
          }}
        />
      </div>

      <div
        className="column w-full gap-2"
        style={{
          maxHeight: showVotes ? "192px" : "0",
          overflowY: isVotesFullyOpen ? "auto" : "hidden",
          transition: `max-height ${EXPAND_DELAY}ms ease`,
        }}
      >
        {sortedVotes.map((vote, i) => {
          const hasComment = (vote?.comment?.trim()?.length ?? 0) > 0;
          const user = findUser(
            vote.user_id,
            members
              .map((u) => u.user_id)
              .filter((u) => !!u && !!u?.id) as User[],
          );

          return (
            <div key={`vote-${i}`} className="row w-full items-start gap-1">
              <TTAvatar user={user} className="w-6 h-6 text-xs" />

              <div className="row items-center gap-px">
                <p className="min-w-4.75 font-medium text-primary-600 text-center">
                  {vote.score}
                </p>
                {hasComment && (
                  <p className="font-medium text-primary-600 min-w-2">{":"}</p>
                )}
              </div>

              {hasComment && (
                <p className="leading-tight mt-1 text-sm">{vote.comment}</p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
