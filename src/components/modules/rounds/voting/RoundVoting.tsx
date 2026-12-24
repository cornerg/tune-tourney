import type {
  Round,
  Submission,
  Vote,
} from "../../../../models/types/tables.ts";
import React from "react";
import TTButton from "../../../primitives/TTButton.tsx";
import SubmissionVote from "./SubmissionVote.tsx";
import { useCurrentUser } from "../../../../api/queries/currentUser/currentUser.ts";
import TTDialog from "../../../primitives/TTDialog.tsx";
import DialogConfirmVotes from "../../../dialogs/DialogConfirmVotes.tsx";
import VoteScoreBar from "./VoteScoreBar.tsx";

interface Props {
  round: Round;
  submissions: Submission[];
}
export default function RoundVoting({ round, submissions }: Props) {
  const [votes, setVotes] = React.useState<Partial<Vote>[]>([]);
  const [isValidScore, setIsValidScore] = React.useState<boolean>(false);
  const [showConfirm, setShowConfirm] = React.useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = React.useState<boolean>(false);

  const { data: currentUser } = useCurrentUser();

  const editVote = React.useCallback((newVote: Partial<Vote>) => {
    setVotes((prevVotes) => {
      return [
        ...prevVotes.filter((v) => v.submission_id !== newVote.submission_id),
        { ...newVote },
      ];
    });
  }, []);

  const canSave = React.useMemo(() => {
    if (isSubmitting || !currentUser?.id || !round.id || !isValidScore) {
      return false;
    }
    const submissionsWithoutAVote = submissions?.filter((sub) => {
      return !votes?.find((vote) => vote.submission_id === sub.id)
        ?.submission_id;
    });
    return !submissionsWithoutAVote.length;
  }, [currentUser, isSubmitting, isValidScore, round, submissions, votes]);

  return (
    <div className="column w-full gap-3">
      <div className="row w-full flex-1 justify-between items-end gap-4">
        <div className="column w-full gap-0">
          <h2>Voting</h2>
          <p className="w-full">
            Give each track a score. Once submitted, votes cannot be changed.
          </p>
        </div>

        <TTButton
          className="w-28"
          disabled={!canSave}
          onClick={() => setShowConfirm(true)}
        >
          SUBMIT
        </TTButton>
      </div>

      <div className="column w-full gap-1">
        <p className="text-base font-medium text-primary">Total Score</p>
        <VoteScoreBar
          votes={votes}
          submissionCount={submissions?.length ?? 0}
          onValidate={setIsValidScore}
          isValid={isValidScore}
        />
      </div>

      {submissions.map((sub) => {
        const vote = votes.find((v) => v.submission_id === sub.id);
        return (
          <SubmissionVote
            key={sub.id}
            submission={sub}
            vote={vote}
            onChange={editVote}
          />
        );
      })}

      <TTDialog
        isOpen={showConfirm}
        onOpenChange={setShowConfirm}
        title="Submit Votes?"
        width={420}
        allowClose={!isSubmitting}
      >
        {!!round?.id && (
          <DialogConfirmVotes
            round={round}
            votes={votes}
            submissions={submissions}
            onClose={() => setShowConfirm(false)}
            isSubmitting={isSubmitting}
            setIsSubmitting={setIsSubmitting}
          />
        )}
      </TTDialog>
    </div>
  );
}
