import React from "react";
import type { Tourney } from "../models/types/tables.ts";
import { useToast } from "../state/stores/toastStore.ts";
import { useInsertTourney } from "../api/queries/tourney/insertTourney.ts";
import { useInsertTourneyUser } from "../api/queries/tourneyUser/insertTourneyUser.ts";
import { useLoadScreen } from "../state/stores/loadScreenStore.ts";
import { useUpdateTourney } from "../api/queries/tourney/updateTourney.ts";

export function useSaveTourney() {
  const { mutateAsync: createTourney } = useInsertTourney();
  const { mutateAsync: updateTourney } = useUpdateTourney();
  const { mutateAsync: createTourneyUser } = useInsertTourneyUser();
  const { show: showLoad, changeText, hide: hideLoad } = useLoadScreen();
  const { showToast } = useToast();

  const save = React.useCallback(
    async (userId: string, saveData: Partial<Tourney>) => {
      if (!userId) {
        return null;
      }
      let savedTourney: Tourney | null;
      try {
        await showLoad(`${!saveData?.id ? "Creating" : "Updating"} tourney`);
        const body = {
          created_by: userId,
          title: saveData.title ?? "Unnamed Tourney",
          round_count: saveData.round_count ?? 3,
          description: saveData.description ?? "",
        };
        if (saveData?.id) {
          (body as Partial<Tourney>).id = saveData.id;
          savedTourney = await updateTourney({
            id: saveData.id,
            newData: body,
          });
        } else {
          savedTourney = await createTourney(body);
          if (!savedTourney?.id) {
            throw new Error("Tourney not returned");
          }
          changeText("Connecting user");
          const userData = {
            user_id: userId,
            tourney_id: savedTourney.id,
            is_owner: true,
          };
          const newTourneyUser = await createTourneyUser({ ...userData });
          if (!newTourneyUser?.id) {
            throw new Error("Tourney User not returned");
          }
        }
        if (!savedTourney?.id) {
          throw new Error("Tourney not returned");
        }
        showToast({
          type: "success",
          title: `Tourney ${savedTourney?.id ? "saved" : "created"}`,
          message: "The tourney data has been successfully saved.",
        });
        return savedTourney;
      } catch (error) {
        console.error(error);
        showToast({
          type: "error",
          title: "Something went wrong",
          message: "The tournament could not be saved.",
        });
        return null;
      } finally {
        await hideLoad();
      }
    },
    [
      changeText,
      createTourney,
      createTourneyUser,
      hideLoad,
      showLoad,
      showToast,
      updateTourney,
    ],
  );

  return { save };
}
