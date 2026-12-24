import type {
  Round,
  Submission,
  Vote,
} from "../../../../models/types/tables.ts";
import React from "react";
import SubmissionResult from "./SubmissionResult.tsx";

interface SubmissionWithScore extends Submission {
  score: number;
  votes: Vote[];
}
export interface SubmissionExtended extends SubmissionWithScore {
  place: number;
}

interface Props {
  round: Round;
  submissions: Submission[];
  votes: Vote[];
}
export default function RoundResults({ round, submissions, votes }: Props) {
  const addData = React.useCallback(
    (submission: Submission): SubmissionWithScore => {
      const subVotes = [...(votes ?? [])].filter(
        (vote) => vote.submission_id === submission.id,
      );
      const score =
        subVotes.reduce((total, cur) => total + (cur.score ?? 0), 0) ?? 0;
      return { ...submission, score, votes: subVotes };
    },
    [votes],
  );

  const sortedSubmissions = React.useMemo(() => {
    const withScore = [...(submissions ?? [])].map((sub): SubmissionWithScore =>
      addData(sub),
    );
    const sorted = withScore.sort((a, b) => b.score - a.score);
    const list: SubmissionExtended[] = [];
    let previousPlace = 0;
    let previousScore = 0;
    for (const submission of sorted) {
      if (submission.score !== previousScore) {
        previousPlace++;
        previousScore = submission.score;
      }
      list.push({ ...submission, place: previousPlace });
    }
    return list;
  }, [submissions, addData]);

  return (
    <div className="column w-full gap-3">
      <div className="column w-full gap-0">
        <h2>Results</h2>
        <p className="w-full">
          This round has finished! Here's how everyone did.
        </p>
      </div>

      <div className="row w-full gap-4 flex-wrap">
        {sortedSubmissions.map((sub) => {
          return (
            <SubmissionResult
              key={sub.id}
              round={round}
              submission={sub}
              placement={sub.place}
            />
          );
        })}
      </div>
    </div>
  );
}
