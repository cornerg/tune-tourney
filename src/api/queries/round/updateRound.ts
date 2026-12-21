import { supabase } from "../../../integrations/supabase/supabase.ts";
import type { Round } from "../../../models/types/tables.ts";
import { useMutation } from "@tanstack/react-query";
import { useCurrentUser } from "../currentUser/currentUser.ts";

interface Input {
  newData: Omit<Partial<Round>, "id">;
  id: string;
}

async function updateRoundFn({ newData, id }: Input) {
  try {
    const saveData = { ...newData };
    saveData.updated_at ??= new Date().toISOString();
    console.log("Save data: ", saveData);
    const { data, success, error } = await supabase
      .from("Rounds")
      .update({ ...saveData })
      .eq("id", id)
      .select();
    if (!success) {
      throw new Error(`(${error.code}) ${error.name}: ${error.message}`);
    }
    return data?.[0] as Round | null;
  } catch (error) {
    console.error("Error updating round: ", error);
    return null;
  }
}

export function useUpdateRound() {
  const { data: currentUser } = useCurrentUser();

  return useMutation({
    mutationFn: (newData: Input) => updateRoundFn(newData),
    onSuccess: (newData, _input, _unknown, context) => {
      if (newData?.id && currentUser?.id) {
        const queryKey = ["rounds", currentUser.id];
        context.client.setQueryData(queryKey, (prev: Round[] | null) => {
          const others = [...(prev ?? [])].filter(
            (row) => row.id !== newData.id,
          );
          return [...others, newData];
        });
      }
    },
  });
}
