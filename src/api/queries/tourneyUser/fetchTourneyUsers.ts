import { supabase } from "../../../integrations/supabase/supabase.ts";
import { PostgrestError } from "@supabase/postgrest-js";
import { useCurrentUser } from "../currentUser/currentUser.ts";
import { useQuery } from "@tanstack/react-query";
import { hour } from "../../../utils/timeUtils.ts";
import type { TourneyUserWithUser } from "../../../models/types/tableJoins.ts";

const columns = "*, user_id (*)";

async function fetchTourneyUsersFn(tourneyId: string | null | undefined) {
  let errorData: PostgrestError | string | undefined;
  try {
    const { data, success, error } = await (tourneyId
      ? supabase
          .from("TourneyUsers")
          .select(columns)
          .eq("tourney_id", tourneyId)
      : supabase.from("TourneyUsers").select(columns));
    if (!success) {
      errorData = error;
      throw new Error(`${error.code}: ${error.message}`);
    }
    return data as TourneyUserWithUser[];
  } catch (e) {
    console.error((e as Error).message, errorData);
    return [];
  }
}

export function useTourneyUsers(tourneyId: string | null | undefined) {
  const { data: currentUser } = useCurrentUser();

  return useQuery({
    queryKey: ["tourneyUsers", tourneyId, currentUser?.id],
    queryFn: () => fetchTourneyUsersFn(tourneyId),
    staleTime: hour,
  });
}
