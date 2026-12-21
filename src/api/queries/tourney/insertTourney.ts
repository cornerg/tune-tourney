import { supabase } from "../../../integrations/supabase/supabase.ts";
import type { Tourney } from "../../../models/types/tables.ts";
import { useMutation } from "@tanstack/react-query";

interface Input {
  created_by: string;
  title: string;
  round_count: number;
  description: string;
}

async function insertTourneyFn(newData: Input) {
  if (!newData.created_by) {
    console.error("No user ID.");
    return null;
  }
  try {
    const { data, success, error } = await supabase
      .from("Tourneys")
      .insert([{ ...newData }])
      .select();
    if (!success) {
      throw new Error(`(${error.code}) ${error.name}: ${error.message}`);
    }
    return data?.[0] as Tourney | null;
  } catch (error) {
    console.error("Error creating tourney: ", error);
    return null;
  }
}

export function useInsertTourney() {
  return useMutation({
    mutationFn: (newData: Input) => insertTourneyFn(newData),
    onSuccess: (newData, _input, _unknown, context) => {
      if (newData?.id) {
        const queryKey = ["tourneys", newData.created_by];
        context.client.setQueryData(queryKey, (prev: Tourney[] | null) => {
          return [...(prev ?? []), newData];
        });
      }
    },
  });
}
