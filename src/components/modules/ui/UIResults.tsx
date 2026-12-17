import SubmissionResult from "../rounds/results/SubmissionResult.tsx";
import React from "react";
import { MOCK_VOTES } from "../../../models/mockData/mockVotes.ts";
import { MOCK_SUBMISSIONS } from "../../../models/mockData/mockSubmissions.ts";
import type { Submission } from "../../../models/types/tables.ts";

export default function UIResults() {
  const submissions = React.useMemo(() => MOCK_SUBMISSIONS, []);
  const votes = React.useMemo(() => MOCK_VOTES, []);

  const addVotes = React.useCallback(
    (submission: Submission) => {
      const useVotes = (votes ?? []).filter(
        (vote) => vote.submission_id === submission.id,
      );
      const score =
        useVotes?.reduce((total, cur) => total + (cur.score ?? 0), 0) ?? 0;
      return { ...submission, score, votes: useVotes };
    },
    [votes],
  );

  const sortedSubmissions = React.useMemo(() => {
    return [...(submissions ?? [])]
      .map((sub) => addVotes(sub))
      .sort((a, b) => {
        return b.score - a.score;
      });
  }, [addVotes, submissions]);

  return (
    <div className="row w-full gap-4 flex-wrap">
      {sortedSubmissions.map((sub, i) => {
        return (
          <SubmissionResult key={sub.id} submission={sub} placement={i + 1} />
        );
      })}
    </div>
  );
}
