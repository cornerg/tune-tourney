import React from "react";
import type { Tourney } from "../models/types/tables.ts";
import { useToast } from "../state/stores/toastStore.ts";
import { useInsertTourney } from "../api/queries/tourney/insertTourney.ts";
import { useInsertTourneyUser } from "../api/queries/tourneyUser/insertTourneyUser.ts";
import { useLoadScreen } from "../state/stores/loadScreenStore.ts";

export function useSaveTourney() {
  const { mutateAsync: createTourney } = useInsertTourney();
  const { mutateAsync: createTourneyUser } = useInsertTourneyUser();
  const { show: showLoad, changeText, hide: hideLoad } = useLoadScreen();
  const { showToast } = useToast();

  const save = React.useCallback(
    async (userId: string, saveData: Partial<Tourney>) => {
      if (!userId) {
        return null;
      }
      let savedTourney: Partial<Tourney> | null = { ...saveData };
      const isNew = !savedTourney?.id;
      try {
        await showLoad(`${isNew ? "Creating" : "Updating"} tourney`);
        const saveData = {
          created_by: userId,
          title: savedTourney.title ?? "Unnamed Tourney",
          round_count: savedTourney.round_count ?? 3,
          description: savedTourney.description ?? "",
        };
        if (!isNew) {
          (saveData as Partial<Tourney>).id = savedTourney.id;
          // await update
        } else {
          savedTourney = await createTourney(saveData);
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
        await hideLoad();
        showToast({
          type: "success",
          title: `Tourney ${savedTourney.id ? "saved" : "created"}`,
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
      }
    },
    [
      changeText,
      createTourney,
      createTourneyUser,
      hideLoad,
      showLoad,
      showToast,
    ],
  );

  return { save };
}
