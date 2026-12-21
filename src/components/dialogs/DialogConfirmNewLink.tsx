import TTButton from "../primitives/TTButton.tsx";
import { useUpdateTourney } from "../../api/queries/tourney/updateTourney.ts";
import React from "react";
import type { Tourney } from "../../models/types/tables.ts";
import { useToast } from "../../state/stores/toastStore.ts";

interface Props {
  type: "member" | "organizer";
  tourneyId: string;
  onClose: () => void;
}
export default function DialogConfirmNewLink({
  type,
  tourneyId,
  onClose,
}: Props) {
  const { mutateAsync: updateTourney } = useUpdateTourney();
  const { showToast } = useToast();

  const handleNewLink = React.useCallback(async () => {
    try {
      const newData: Partial<Tourney> = {};
      const newId = crypto.randomUUID();
      if (type === "organizer") {
        newData.invite_organizer_id = newId;
      } else {
        newData.invite_member_id = newId;
      }
      const response = await updateTourney({ id: tourneyId, newData });
      if (!response?.id) {
        throw new Error("No tourney ID returned");
      }
      showToast({
        type: "success",
        title: "Tourney updated",
        message: "A new invitation link has been generated.",
      });
      onClose();
    } catch (error) {
      console.error(error);
      showToast({
        type: "error",
        title: "Something went wrong",
        message: "The tourney could not be updated.",
      });
    }
  }, [onClose, showToast, tourneyId, type, updateTourney]);

  return (
    <div className="column w-full gap-4">
      <div className="column w-full gap-2">
        <p>Do you want to generate a new invitation link for {type}s?</p>
        <p>Previous links will no longer work.</p>
      </div>

      <div className="row w-full gap-4 justify-end items-end">
        <TTButton buttonType="secondary" className="w-24" onClick={onClose}>
          CANCEL
        </TTButton>

        <TTButton className="w-30" onClick={() => void handleNewLink()}>
          CONTINUE
        </TTButton>
      </div>
    </div>
  );
}
