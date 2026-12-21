import { supabase } from "../../../integrations/supabase/supabase.ts";
import type { TourneyUser } from "../../../models/types/tables.ts";
import { useMutation } from "@tanstack/react-query";
import { useCurrentUser } from "../currentUser/currentUser.ts";

interface Input {
  user_id: string;
  tourney_id: string;
  is_owner: boolean;
}

async function insertTourneyUserFn(newData: Input) {
  try {
    const { data, success, error } = await supabase
      .from("TourneyUsers")
      .insert([{ ...newData }])
      .select();
    if (!success) {
      throw new Error(`(${error.code}) ${error.name}: ${error.message}`);
    }
    return data?.[0] as TourneyUser | null;
  } catch (error) {
    console.error("Error adding user to tourney: ", error);
    return null;
  }
}

export function useInsertTourneyUser() {
  const { data: currentUser } = useCurrentUser();

  return useMutation({
    mutationFn: (newData: Input) => insertTourneyUserFn(newData),
    onSuccess: (newData, _input, _unknown, context) => {
      if (newData?.id && currentUser?.id) {
        const queryKey = ["tourneyUsers", newData.tourney_id, currentUser.id];
        context.client.setQueryData(queryKey, (prev: TourneyUser[] | null) => {
          return [...(prev ?? []), newData];
        });
      }
    },
  });
}
