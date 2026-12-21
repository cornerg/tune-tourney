import { supabase } from "../../../integrations/supabase/supabase.ts";
import type { Tourney } from "../../../models/types/tables.ts";
import { useMutation } from "@tanstack/react-query";
import { useCurrentUser } from "../currentUser/currentUser.ts";

interface Input {
  newData: Omit<Partial<Tourney>, "id">;
  id: string;
}

async function updateTourneyFn({ newData, id }: Input) {
  try {
    const { data, success, error } = await supabase
      .from("Tourneys")
      .update({ ...newData })
      .eq("id", id)
      .select();
    if (!success) {
      throw new Error(`(${error.code}) ${error.name}: ${error.message}`);
    }
    return data?.[0] as Tourney | null;
  } catch (error) {
    console.error("Error updating tourney: ", error);
    return null;
  }
}

export function useUpdateTourney() {
  const { data: currentUser } = useCurrentUser();

  return useMutation({
    mutationFn: (newData: Input) => updateTourneyFn(newData),
    onSuccess: (newData, _input, _unknown, context) => {
      if (newData?.id && currentUser?.id) {
        const queryKey = ["tourneys", currentUser.id];
        context.client.setQueryData(queryKey, (prev: Tourney[] | null) => {
          const others = [...(prev ?? [])].filter(
            (row) => row.id !== newData.id,
          );
          return [...others, newData];
        });
      }
    },
  });
}
