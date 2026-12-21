import { useNavigate } from "@tanstack/react-router";
import { useCallJoinTourneyFunction } from "../api/queries/tourneyUser/callJoinTourneyFunction.ts";
import { useLoadScreen } from "../state/stores/loadScreenStore.ts";
import { useToast } from "../state/stores/toastStore.ts";
import React from "react";

const uuidRegex = new RegExp(
  /(?<=^)new(?=$)|(?<=^)\w{8}-\w{4}-\w{4}-\w{4}-\w{12}(?=$)/,
  "g",
);

export function useJoinTourney() {
  const { mutateAsync: callJoinTourney } = useCallJoinTourneyFunction();
  const { show: showLoad, hide: hideLoad } = useLoadScreen();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const joinTourney = React.useCallback(
    async (joinId: string, userId: string) => {
      console.log("Join tourney: ", joinId, userId);
      if (!joinId || !userId) {
        console.error("Invalid joinId or userId");
        return;
      }
      const validJoinId = joinId.match(uuidRegex)?.[0];
      if (!validJoinId) {
        console.error("Invalid joinId");
        return;
      }
      try {
        await showLoad("Joining tourney");
        const response = await callJoinTourney({
          userId,
          joinId: validJoinId,
        });
        if (!response?.id) {
          throw new Error("Invalid return for joining tourney");
        }
        showToast({
          type: "success",
          title: "Joined Tourney",
          message: "You've been successfully added to this tourney.",
        });
        await navigate({
          to: "/tourney/$tourneyId",
          params: { tourneyId: response.id },
          search: (prev) => {
            // eslint-disable-next-line @typescript-eslint/no-unused-vars
            const { join, ...rest } = prev;
            return rest;
          },
        });
      } catch (error) {
        console.error(error);
        showToast({
          type: "error",
          title: "Something went wrong",
          message: "You could not be added to the tourney.",
        });
        await navigate({
          to: location.pathname,
          search: (prev) => {
            // eslint-disable-next-line @typescript-eslint/no-unused-vars
            const { join, ...rest } = prev;
            return rest;
          },
        });
      } finally {
        await hideLoad();
      }
    },
    [hideLoad, callJoinTourney, navigate, showLoad, showToast],
  );

  return { joinTourney };
}
