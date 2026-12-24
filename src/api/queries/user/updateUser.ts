import { supabase } from "../../../integrations/supabase/supabase.ts";
import type { User } from "../../../models/types/tables.ts";
import { useMutation } from "@tanstack/react-query";

interface Input {
  newData: Omit<Omit<Partial<User>, "id">, "created_at">;
  id: string;
}

async function updateUserFn({ newData, id }: Input) {
  try {
    const { data, success, error } = await supabase
      .from("Users")
      .update({ ...newData })
      .eq("id", id)
      .select();
    if (!success) {
      throw new Error(`(${error.code}) ${error.name}: ${error.message}`);
    }
    return data?.[0] as User | null;
  } catch (error) {
    console.error("Error updating user: ", error);
    return null;
  }
}

export function useUpdateUser() {
  return useMutation({
    mutationFn: (input: Input) => updateUserFn(input),
    onSuccess: (newData, _input, _unknown, context) => {
      if (newData?.id) {
        const queryKey = ["currentUser"];
        context.client.setQueryData(queryKey, newData);
      }
    },
  });
}
