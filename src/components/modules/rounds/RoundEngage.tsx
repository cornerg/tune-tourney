import type { Round, Submission, Vote } from "../../../models/types/tables.ts";
import React from "react";
import { useCurrentUser } from "../../../api/queries/currentUser/currentUser.ts";
import {
  roundStatusClosed,
  roundStatusPending,
  roundStatusSubmitting,
  roundStatusVoting,
} from "../../../models/types/RoundStatus.ts";
import RoundSubmit from "./submitting/RoundSubmit.tsx";
import RoundVoting from "./voting/RoundVoting.tsx";
import RoundReview from "./review/RoundReview.tsx";
import RoundResults from "./results/RoundResults.tsx";

interface Props {
  round: Round;
  submissions: Submission[];
  votes: Vote[];
}
export default function ({ round, submissions, votes }: Props) {
  const { data: currentUser } = useCurrentUser();

  const currentUserSubmission = React.useMemo(() => {
    if (!currentUser?.id || !submissions?.length) return null;
    return submissions.find((sub) => sub.user_id === currentUser.id) ?? null;
  }, [currentUser, submissions]);

  const othersSubmissions = React.useMemo(() => {
    if (!submissions?.length || !currentUser?.id) return [];
    return submissions.filter((sub) => sub.user_id !== currentUser.id);
  }, [submissions, currentUser]);

  const currentUserVotes = React.useMemo(() => {
    if (!currentUser?.id || !votes?.length) return [];
    return votes.filter((vote) => vote.user_id === currentUser.id);
  }, [currentUser, votes]);

  const hasVoted = React.useMemo(() => {
    return !!currentUserVotes?.length && !!currentUserVotes?.[0]?.id;
  }, [currentUserVotes]);

  if (round.status === roundStatusPending.number) {
    return (
      <div className="column w-full gap-3">
        <div className="column w-full gap-0">
          <h2>Round Pending</h2>
          <p className="w-full">This round hasn't started yet.</p>
        </div>
      </div>
    );
  }

  if (round.status === roundStatusSubmitting.number) {
    return (
      <RoundSubmit round={round} sourceSubmission={currentUserSubmission} />
    );
  }

  if (round.status === roundStatusVoting.number && !hasVoted) {
    return <RoundVoting round={round} submissions={othersSubmissions} />;
  }

  if (round.status === roundStatusVoting.number && hasVoted) {
    return <RoundReview submissions={submissions} />;
  }

  if (round.status === roundStatusClosed.number) {
    return (
      <RoundResults round={round} submissions={submissions} votes={votes} />
    );
  }

  return (
    <div className="column w-full gap-3">
      <div className="column w-full gap-0">
        <h2>Unhandled Status</h2>
        <p className="w-full">Somehow this round has an invalid status.</p>
      </div>
    </div>
  );
}
