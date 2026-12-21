import { supabase } from "../../../integrations/supabase/supabase.ts";
import type { TourneyUser } from "../../../models/types/tables.ts";
import { useMutation } from "@tanstack/react-query";
import { useCurrentUser } from "../currentUser/currentUser.ts";

async function deleteTourneyUserFn(tourneyUserId: string) {
  if (!tourneyUserId) {
    return null;
  }
  try {
    const { status } = await supabase
      .from("TourneyUsers")
      .delete()
      .eq("id", tourneyUserId);
    if (!status?.toString().startsWith("2")) {
      throw new Error(`returned non-200 status: ${status}`);
    }
    return tourneyUserId;
  } catch (error) {
    console.error("Error adding user to tourney: ", error);
    return null;
  }
}

export function useDeleteTourneyUser() {
  const { data: currentUser } = useCurrentUser();

  return useMutation({
    mutationFn: (tourneyUser: TourneyUser) =>
      deleteTourneyUserFn(tourneyUser.id),
    onSuccess: (response, tourneyUser, _unknown, context) => {
      if (response && currentUser?.id) {
        const tourneyId = tourneyUser.tourney_id;
        const queryKey = ["tourneyUsers", tourneyId, currentUser.id];
        context.client.setQueryData(queryKey, (prev: TourneyUser[] | null) => {
          const others = [...(prev ?? [])].filter((row) => row.id !== response);
          return [...others];
        });
      }
    },
  });
}
