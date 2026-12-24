import type { Round, Submission, Vote } from "../../models/types/tables.ts";
import React from "react";
import TTButton from "../primitives/TTButton.tsx";
import { useCurrentUser } from "../../api/queries/currentUser/currentUser.ts";
import { useLoadScreen } from "../../state/stores/loadScreenStore.ts";
import { useToast } from "../../state/stores/toastStore.ts";
import { useInsertVotes } from "../../api/queries/vote/insertVotes.ts";

interface Props {
  round: Round;
  submissions: Submission[];
  votes: Partial<Vote>[];
  isSubmitting: boolean;
  setIsSubmitting: React.Dispatch<React.SetStateAction<boolean>>;
  onClose: () => void;
}
export default function DialogConfirmVotes({
  round,
  submissions,
  votes,
  isSubmitting,
  setIsSubmitting,
  onClose,
}: Props) {
  const { data: currentUser } = useCurrentUser();
  const { mutateAsync: createVotes } = useInsertVotes();
  const { show: showLoad, hide: hideLoad } = useLoadScreen();
  const { showToast } = useToast();

  const handleSubmit = React.useCallback(async () => {
    if (!round.id || !currentUser?.id || votes.length !== submissions?.length) {
      console.error("Missing required field");
      return;
    }
    setIsSubmitting(true);
    try {
      await showLoad("Submitting votes");
      const body: Partial<Vote>[] = votes.map((vote) => ({
        score: vote.score ?? 0,
        comment: vote.comment ?? "",
        submission_id: vote.submission_id ?? null,
      }));
      const response = await createVotes({
        roundId: round.id,
        userId: currentUser.id,
        votes: [...body],
      });
      if (!Array.isArray(response) || !response?.[0]?.id) {
        throw new Error("Votes array not returned");
      }
      showToast({
        type: "success",
        title: "Votes submitted",
        message: "Your votes are saved! Stay tuned for results!",
      });
    } catch (error) {
      console.error(error);
      showToast({
        type: "error",
        title: "Something went wrong",
        message: "Your votes could not be submitted.",
      });
    } finally {
      setIsSubmitting(false);
      await hideLoad();
    }
  }, [
    createVotes,
    currentUser,
    hideLoad,
    round,
    setIsSubmitting,
    showLoad,
    showToast,
    submissions,
    votes,
  ]);

  return (
    <div className="column w-full gap-4">
      <div className="column w-full gap-2">
        <p>Are you sure you're ready to submit your votes?</p>

        <p className="font-bold text-gray-700">
          You cannot change your votes after submitting.
        </p>
      </div>

      <div className="row w-full gap-4 justify-end items-end">
        <TTButton
          buttonType="secondary"
          disabled={isSubmitting}
          aria-disabled={isSubmitting}
          className="w-24"
          onClick={onClose}
        >
          CANCEL
        </TTButton>

        <TTButton
          disabled={isSubmitting}
          aria-disabled={isSubmitting}
          className="w-24"
          onClick={() => void handleSubmit()}
        >
          SUBMIT
        </TTButton>
      </div>
    </div>
  );
}
