import { supabase } from "../../../integrations/supabase/supabase.ts";
import { PostgrestError } from "@supabase/postgrest-js";
import type { Vote } from "../../../models/types/tables.ts";
import { useCurrentUser } from "../currentUser/currentUser.ts";
import { useQuery } from "@tanstack/react-query";
import { hour } from "../../../utils/timeUtils.ts";

interface Response {
  data?: {
    votes: Vote[];
  } | null;
  error?: PostgrestError | null;
}

async function fetchRoundVotesFn(roundId: string | null | undefined) {
  if (!roundId) {
    return [];
  }
  try {
    const response = await supabase.functions.invoke("fetch-round-votes", {
      body: { roundId },
    });
    const { data, error } = response as Response;
    if (error) {
      throw new Error(`${error.code}: ${error.message}`);
    }
    return data?.votes;
  } catch (e) {
    console.error((e as Error).message);
    return [];
  }
}

export function useRoundVotes(roundId: string | null | undefined) {
  const { data: currentUser } = useCurrentUser();

  return useQuery({
    queryKey: ["roundVotes", roundId, currentUser?.id],
    queryFn: () => fetchRoundVotesFn(roundId),
    staleTime: hour,
  });
}
