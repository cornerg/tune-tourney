import { supabase } from "../../../integrations/supabase/supabase.ts";
import { PostgrestError } from "@supabase/postgrest-js";
import { useCurrentUser } from "../currentUser/currentUser.ts";
import { useQuery } from "@tanstack/react-query";
import { hour } from "../../../utils/timeUtils.ts";
import type { Score } from "../../../models/types/Score.ts";

interface Response {
  data?: {
    scores: Score[];
  } | null;
  error?: PostgrestError | null;
}

async function fetchStandingsFn(tourneyId: string | null | undefined) {
  if (!tourneyId) {
    return [];
  }
  try {
    const response = await supabase.functions.invoke("fetch-tourney-scores", {
      body: { tourneyId },
    });
    const { data, error } = response as Response;
    if (error) {
      throw new Error(`${error.code}: ${error.message}`);
    }
    return data?.scores ?? [];
  } catch (e) {
    console.error((e as Error).message);
    return [];
  }
}

export function useStandings(tourneyId: string | null | undefined) {
  const { data: currentUser } = useCurrentUser();

  return useQuery({
    queryKey: ["standings", tourneyId, currentUser?.id],
    queryFn: () => fetchStandingsFn(tourneyId),
    staleTime: hour,
  });
}
