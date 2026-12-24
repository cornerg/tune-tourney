import { supabase } from "../../../integrations/supabase/supabase.ts";
import type { Submission } from "../../../models/types/tables.ts";
import { useMutation } from "@tanstack/react-query";
import { useCurrentUser } from "../currentUser/currentUser.ts";

interface Input {
  newData: Omit<Partial<Submission>, "id">;
  id: string;
}

async function updateSubmissionFn({ newData, id }: Input) {
  try {
    const saveData = { ...newData };
    const { data, success, error } = await supabase
      .from("Submissions")
      .update({ ...saveData })
      .eq("id", id)
      .select();
    if (!success) {
      throw new Error(`(${error.code}) ${error.name}: ${error.message}`);
    }
    return data?.[0] as Submission | null;
  } catch (error) {
    console.error("Error updating submission: ", error);
    return null;
  }
}

export function useUpdateSubmission() {
  const { data: currentUser } = useCurrentUser();

  return useMutation({
    mutationFn: (newData: Input) => updateSubmissionFn(newData),
    onSuccess: (newData, _input, _unknown, context) => {
      if (newData?.round_id && currentUser?.id) {
        const queryKey = [
          "roundSubmissions",
          newData.round_id,
          currentUser?.id,
        ];
        context.client.setQueryData(queryKey, (prev: Submission[] | null) => {
          const others = [...(prev ?? [])].filter(
            (row) => row.id !== newData.id,
          );
          return [...others, newData];
        });
      }
    },
  });
}
