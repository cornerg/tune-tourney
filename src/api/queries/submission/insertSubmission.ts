import { supabase } from "../../../integrations/supabase/supabase.ts";
import type { Submission } from "../../../models/types/tables.ts";
import { useMutation } from "@tanstack/react-query";
import { useCurrentUser } from "../currentUser/currentUser.ts";

interface Input extends Omit<Partial<Submission>, "round_id"> {
  round_id: string;
}

async function insertSubmissionFn(newData: Input) {
  try {
    const { data, success, error } = await supabase
      .from("Submissions")
      .insert([{ ...newData }])
      .select();
    if (!success) {
      throw new Error(`(${error.code}) ${error.name}: ${error.message}`);
    }
    return data?.[0] as Submission | null;
  } catch (error) {
    console.error("Error creating submission: ", error);
    return null;
  }
}

export function useInsertSubmission() {
  const { data: currentUser } = useCurrentUser();

  return useMutation({
    mutationFn: (newData: Input) => insertSubmissionFn(newData),
    onSuccess: (newData, _input, _unknown, context) => {
      if (newData?.id && newData?.round_id && currentUser?.id) {
        const queryKey = [
          "roundSubmissions",
          newData.round_id,
          currentUser?.id,
        ];
        context.client.setQueryData(queryKey, (prev: Submission[] | null) => {
          return [...(prev ?? []), newData];
        });
      }
    },
  });
}
