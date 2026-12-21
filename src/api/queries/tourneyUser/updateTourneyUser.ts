import { supabase } from "../../../integrations/supabase/supabase.ts";
import type { TourneyUser } from "../../../models/types/tables.ts";
import { useMutation } from "@tanstack/react-query";
import { useCurrentUser } from "../currentUser/currentUser.ts";

interface Input {
  newData: Omit<Partial<TourneyUser>, "id">;
  id: string;
}

async function updateTourneyUserFn({ newData, id }: Input) {
  try {
    const { data, success, error } = await supabase
      .from("TourneyUsers")
      .update({ ...newData })
      .eq("id", id)
      .select();
    if (!success) {
      throw new Error(`(${error.code}) ${error.name}: ${error.message}`);
    }
    return data?.[0] as TourneyUser | null;
  } catch (error) {
    console.error("Error updating tourney user: ", error);
    return null;
  }
}

export function useUpdateTourneyUser() {
  const { data: currentUser } = useCurrentUser();

  return useMutation({
    mutationFn: (newData: Input) => updateTourneyUserFn(newData),
    onSuccess: (newData, _input, _unknown, context) => {
      if (newData?.id && currentUser?.id) {
        const queryKey = ["tourneyUsers", newData.tourney_id, currentUser.id];
        context.client.setQueryData(queryKey, (prev: TourneyUser[] | null) => {
          const others = [...(prev ?? [])].filter(
            (row) => row.id !== newData.id,
          );
          return [...others, newData];
        });
      }
    },
  });
}
