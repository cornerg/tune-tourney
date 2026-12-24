import type { Round, Submission } from "../../../../models/types/tables.ts";
import React from "react";
import {
  allMusicPlatforms,
  getMusicPlatform,
} from "../../../../models/types/MusicPlatform.ts";
import SubmissionEdit from "./SubmissionEdit.tsx";
import TTButton from "../../../primitives/TTButton.tsx";
import { useInsertSubmission } from "../../../../api/queries/submission/insertSubmission.ts";
import { useUpdateSubmission } from "../../../../api/queries/submission/updateSubmission.ts";
import { useLoadScreen } from "../../../../state/stores/loadScreenStore.ts";
import { useToast } from "../../../../state/stores/toastStore.ts";
import { useCurrentUser } from "../../../../api/queries/currentUser/currentUser.ts";

const DEFAULT_DATA: Partial<Submission> = {
  media_id: "",
  comment: "",
};

interface Props {
  round: Round;
  sourceSubmission: Submission | null;
}
export default function RoundSubmit({ round, sourceSubmission }: Props) {
  const [editingSubmission, setEditingSubmission] =
    React.useState<Partial<Submission>>(DEFAULT_DATA);
  const [url, setUrl] = React.useState<string>("");
  const [isSaving, setIsSaving] = React.useState<boolean>(false);

  const syncedSubmissionId = React.useRef<string>("");
  const { mutateAsync: createSubmission } = useInsertSubmission();
  const { mutateAsync: updateSubmission } = useUpdateSubmission();
  const { data: currentUser } = useCurrentUser();
  const { show: showLoad, hide: hideLoad } = useLoadScreen();
  const { showToast } = useToast();

  // When the submission is loaded (or the ID changes), preset the URL so the video displays
  React.useEffect(() => {
    const sourceId = sourceSubmission?.id ?? "";
    if (syncedSubmissionId.current !== sourceId) {
      syncedSubmissionId.current = sourceId;
      setEditingSubmission({ ...DEFAULT_DATA, ...sourceSubmission });
      let newSavedUrl = "";
      if (sourceSubmission?.media_id && sourceSubmission.platform) {
        const urlTemplate = getMusicPlatform(
          sourceSubmission.platform,
        )?.urlTemplate;
        if (urlTemplate) {
          newSavedUrl = urlTemplate.replace(
            "<media_id>",
            sourceSubmission.media_id,
          );
        }
      }
      setUrl(newSavedUrl);
    }
  }, [sourceSubmission]);

  const canSave = React.useMemo(() => {
    if (
      !editingSubmission?.media_id ||
      !editingSubmission?.platform ||
      isSaving
    ) {
      return false;
    }
    return (
      editingSubmission.media_id !== sourceSubmission?.media_id ||
      editingSubmission.comment !== sourceSubmission.comment
    );
  }, [editingSubmission, sourceSubmission, isSaving]);

  const submissionError = React.useMemo(() => {
    if (!url) return;
    if (!allMusicPlatforms.find((plat) => url.match(plat.pattern)?.[0])) {
      return "Unrecognized URL format.";
    }
  }, [url]);

  const handleSave = React.useCallback(async () => {
    if (
      !round.id ||
      !editingSubmission.media_id ||
      !editingSubmission.platform ||
      !currentUser?.id
    ) {
      console.error("Missing required field");
      return;
    }
    setIsSaving(true);
    try {
      await showLoad("Saving submission");
      let response: Submission | null;
      const body: Partial<Submission> = {
        media_id: editingSubmission.media_id,
        platform: editingSubmission.platform,
        comment: editingSubmission.comment,
      };
      if (editingSubmission.id) {
        response = await updateSubmission({
          id: editingSubmission.id,
          newData: body,
        });
      } else {
        body.round_id = round.id;
        body.user_id = currentUser.id;
        response = await createSubmission(
          body as Omit<Partial<Submission>, "round_id"> & { round_id: string },
        );
      }
      if (!response?.id) {
        throw new Error("Submission not returned");
      }
      showToast({
        type: "success",
        title: `Submission ${editingSubmission?.id ? "saved" : "created"}`,
        message: "Your submission has been successfully saved.",
      });
    } catch (error) {
      console.error(error);
      showToast({
        type: "error",
        title: "Something went wrong",
        message: "Your submission could not be saved.",
      });
    } finally {
      setIsSaving(false);
      await hideLoad();
    }
  }, [
    createSubmission,
    currentUser,
    editingSubmission,
    hideLoad,
    round,
    showLoad,
    showToast,
    updateSubmission,
  ]);

  return (
    <div className="column w-full gap-3">
      <div className="row w-full flex-1 justify-between items-end gap-4">
        <div className="column w-full gap-0">
          <h2>Your Submission</h2>
          <p className="w-full">
            Submit your track for this round. You can edit until voting starts.
          </p>
        </div>

        <TTButton
          className="w-28"
          disabled={!canSave}
          onClick={() => void handleSave()}
        >
          SAVE
        </TTButton>
      </div>

      <SubmissionEdit
        data={editingSubmission}
        setData={setEditingSubmission}
        url={url}
        setUrl={setUrl}
        error={submissionError}
      />
    </div>
  );
}
