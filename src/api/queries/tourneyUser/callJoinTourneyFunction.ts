import { supabase } from "../../../integrations/supabase/supabase.ts";
import type { Tourney } from "../../../models/types/tables.ts";
import { useMutation } from "@tanstack/react-query";
import type { PostgrestError } from "@supabase/postgrest-js";

interface Input {
  userId: string;
  joinId: string;
}

interface Response {
  data?: Tourney | null;
  error?: PostgrestError | null;
}

async function callJoinTourneyFn(newData: Input) {
  try {
    const response = await supabase.functions.invoke("join-tourney", {
      body: {
        userId: newData.userId ?? "",
        joinId: newData.joinId ?? "",
      },
    });
    const { data, error } = response as Response;
    if (error) {
      throw new Error(`(${error.code}) ${error.name}: ${error.message}`);
    }
    if (!data?.id) {
      throw new Error("Tourney not returned");
    }
    return data as Tourney | null;
  } catch (error) {
    console.error("Error joining tourney: ", error);
    return null;
  }
}

export function useCallJoinTourneyFunction() {
  return useMutation({
    mutationFn: (newData: Input) => callJoinTourneyFn(newData),
    onSuccess: (newData, input, _unknown, context) => {
      if (newData?.id && input.userId) {
        const queryKey = ["tourneys", input.userId];
        context.client.setQueryData(queryKey, (prev: Tourney[] | null) => {
          const others = (prev ?? []).filter((row) => row.id !== newData.id);
          return [...others, newData];
        });
      }
    },
  });
}
