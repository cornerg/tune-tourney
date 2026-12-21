import { supabase } from "../../../integrations/supabase/supabase.ts";
import { PostgrestError } from "@supabase/postgrest-js";
import type { Tourney } from "../../../models/types/tables.ts";
import { useCurrentUser } from "../currentUser/currentUser.ts";
import { useQuery } from "@tanstack/react-query";
import { hour } from "../../../utils/timeUtils.ts";

interface Response {
  data?: {
    tourneys: Tourney[];
  } | null;
  error?: PostgrestError | null;
}

async function fetchTourneysFn() {
  try {
    const response = await supabase.functions.invoke("fetch-tourneys");
    const { data, error } = response as Response;
    if (error) {
      throw new Error(`${error.code}: ${error.message}`);
    }
    return data?.tourneys;
  } catch (e) {
    console.error((e as Error).message);
    return [];
  }
}

export function useTourneys() {
  const { data: currentUser } = useCurrentUser();

  return useQuery({
    queryKey: ["tourneys", currentUser?.id],
    queryFn: () => fetchTourneysFn(),
    staleTime: hour,
  });
}
