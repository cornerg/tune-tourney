import { supabase } from "../../../integrations/supabase/supabase.ts";
import { PostgrestError } from "@supabase/postgrest-js";
import type { Round } from "../../../models/types/tables.ts";
import { useCurrentUser } from "../currentUser/currentUser.ts";
import { useQuery } from "@tanstack/react-query";
import { hour } from "../../../utils/timeUtils.ts";

async function fetchRoundsFn() {
  let errorData: PostgrestError | string | undefined;
  try {
    const { data, success, error } = await supabase.from("Rounds").select();
    if (!success) {
      errorData = error;
      throw new Error(`${error.code}: ${error.message}`);
    }
    return data as Round[];
  } catch (e) {
    console.error("Error fetching rounds: ", (e as Error).message, errorData);
    return [];
  }
}

export function useRounds() {
  const { data: currentUser } = useCurrentUser();

  return useQuery({
    queryKey: ["rounds", currentUser?.id],
    queryFn: () => fetchRoundsFn(),
    staleTime: hour,
  });
}
