import { useUpdateRound } from "../api/queries/round/updateRound.ts";
import { useInsertRound } from "../api/queries/round/insertRound.ts";
import { useLoadScreen } from "../state/stores/loadScreenStore.ts";
import { useToast } from "../state/stores/toastStore.ts";
import React from "react";
import type { Round } from "../models/types/tables.ts";

export function useSaveRound() {
  const { mutateAsync: createRound } = useInsertRound();
  const { mutateAsync: updateRound } = useUpdateRound();
  const { show: showLoad, hide: hideLoad } = useLoadScreen();
  const { showToast } = useToast();

  const save = React.useCallback(
    async (saveData: Partial<Round>) => {
      let savedRound: Partial<Round> | null;
      try {
        await showLoad(`${!saveData?.id ? "Creating" : "Updating"} round`);
        const body = {
          title: saveData.title ?? "Unnamed Round",
          description: saveData.description ?? "",
        };
        if (saveData.id) {
          (body as Partial<Round>).id = saveData.id;
          savedRound = await updateRound({ id: saveData.id, newData: body });
        } else {
          if (!saveData.tourney_id) {
            throw new Error("No tourney for new round");
          }
          (body as Partial<Round>).tourney_id = saveData.tourney_id;
          savedRound = await createRound(
            body as Omit<Partial<Round>, "tourney_id"> & { tourney_id: string },
          );
        }
        if (!savedRound?.id) {
          throw new Error("Round not returned");
        }
        showToast({
          type: "success",
          title: `Round ${savedRound?.id ? "saved" : "created"}`,
          message: "The round data has been successfully saved.",
        });
        return savedRound;
      } catch (error) {
        console.error(error);
        showToast({
          type: "error",
          title: "Something went wrong",
          message: "The round could not be saved.",
        });
        return null;
      } finally {
        await hideLoad();
      }
    },
    [createRound, hideLoad, showLoad, showToast, updateRound],
  );

  return { save };
}
