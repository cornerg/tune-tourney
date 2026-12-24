import { supabase } from "../../../integrations/supabase/supabase.ts";
import type { Round } from "../../../models/types/tables.ts";
import { useMutation } from "@tanstack/react-query";
import { useCurrentUser } from "../currentUser/currentUser.ts";

interface Input extends Omit<Partial<Round>, "tourney_id"> {
  tourney_id: string;
}

async function insertRoundFn(newData: Input) {
  try {
    const body = { ...newData };
    body.updated_at ??= new Date().toISOString();
    const { data, success, error } = await supabase
      .from("Rounds")
      .insert([{ ...newData }])
      .select();
    if (!success) {
      throw new Error(`(${error.code}) ${error.name}: ${error.message}`);
    }
    return data?.[0] as Round | null;
  } catch (error) {
    console.error("Error creating round: ", error);
    return null;
  }
}

export function useInsertRound() {
  const { data: currentUser } = useCurrentUser();

  return useMutation({
    mutationFn: (newData: Input) => insertRoundFn(newData),
    onSuccess: (newData, _input, _unknown, context) => {
      if (newData?.id && currentUser?.id) {
        const queryKey = ["rounds", currentUser.id];
        context.client.setQueryData(queryKey, (prev: Round[] | null) => {
          return [...(prev ?? []), newData];
        });
      }
    },
  });
}
