import type { Round, Submission, Vote } from "../../models/types/tables.ts";
import type { TourneyUserWithUser } from "../../models/types/tableJoins.ts";
import React from "react";
import TTButton from "../primitives/TTButton.tsx";
import { useUpdateRound } from "../../api/queries/round/updateRound.ts";
import { useLoadScreen } from "../../state/stores/loadScreenStore.ts";
import { useToast } from "../../state/stores/toastStore.ts";
import type { RoundStatusIndex } from "../../models/types/RoundStatus.ts";
import { getRoundStatus } from "../../models/types/RoundStatus.ts";

interface Props {
  round: Round;
  members: TourneyUserWithUser[];
  submissions: Submission[];
  votes: Vote[];
  onClose: () => void;
  submitting?: boolean;
  setSubmitting?: React.Dispatch<React.SetStateAction<boolean>>;
}
export default function DialogConfirmAdvance({
  round,
  members,
  submissions,
  votes,
  onClose,
  submitting,
  setSubmitting,
}: Props) {
  const { mutateAsync: updateRound } = useUpdateRound();
  const { show: showLoad, hide: hideLoad } = useLoadScreen();
  const { showToast } = useToast();

  const submitted = React.useMemo(() => {
    return members.filter((tUser) => {
      if (round.status === 1) {
        return !!submissions.find((sub) => sub.user_id === tUser.user_id?.id)
          ?.id;
      } else if (round.status === 2) {
        return !!votes.find((vote) => vote.user_id === tUser.user_id?.id)?.id;
      } else {
        return true;
      }
    });
  }, [members, round.status, submissions, votes]);

  const unsubmitted = React.useMemo(() => {
    return members.filter((tUser) => {
      return !submitted.map((u) => u.id).includes(tUser.id);
    });
  }, [members, submitted]);

  const message = React.useMemo(() => {
    switch (round.status) {
      case 0:
        return "Are you sure you want to begin submissions?";
      case 1:
        return "Are you sure you want to close submissions and start voting?";
      case 2:
        return "Are you sure you want to conclude the round and reveal the results?";
      default:
        return "Are you sure you want to advance this round?";
    }
  }, [round.status]);

  const handleAdvance = React.useCallback(async () => {
    if (!round.id) {
      return;
    }
    const nextStatus = getRoundStatus(
      Math.min(3, round.status + 1) as RoundStatusIndex,
    );
    let isSuccess = false;
    try {
      if (setSubmitting) {
        setSubmitting(true);
      }
      await showLoad("Advancing round");
      const response = await updateRound({
        id: round.id,
        newData: { status: nextStatus.number },
      });
      if (!response?.id) {
        throw new Error("Round not returned");
      }
      showToast({
        type: "success",
        title: "Round Updated",
        message: "The round has moved to the next stage.",
      });
      isSuccess = true;
    } catch (error) {
      console.error(error);
      showToast({
        type: "error",
        title: "Something went wrong",
        message: "The round could not be updated.",
      });
    } finally {
      await hideLoad();
      if (setSubmitting) {
        setSubmitting(false);
      }
      if (isSuccess) {
        onClose();
      }
    }
  }, [
    hideLoad,
    onClose,
    round,
    setSubmitting,
    showLoad,
    showToast,
    updateRound,
  ]);

  return (
    <div className="column w-full gap-4">
      <div className="column w-full gap-2">
        {unsubmitted.length > 0 && (
          <p className="font-bold text-gray-700">
            {unsubmitted.length.toLocaleString("en-US")} participant
            {unsubmitted.length === 1 ? " hasn't" : "s haven't"} yet{" "}
            {round.status === 2 ? "voted" : "submitted"}.
          </p>
        )}

        <p>{message}</p>
      </div>

      <div className="row w-full gap-4 justify-end items-end">
        <TTButton
          buttonType="secondary"
          disabled={submitting}
          aria-disabled={submitting}
          className="w-24"
          onClick={onClose}
        >
          CANCEL
        </TTButton>

        <TTButton
          disabled={submitting}
          aria-disabled={submitting}
          className="w-30"
          onClick={() => void handleAdvance()}
        >
          CONTINUE
        </TTButton>
      </div>
    </div>
  );
}
