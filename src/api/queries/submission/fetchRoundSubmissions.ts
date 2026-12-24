import { supabase } from "../../../integrations/supabase/supabase.ts";
import { PostgrestError } from "@supabase/postgrest-js";
import type { Submission } from "../../../models/types/tables.ts";
import { useCurrentUser } from "../currentUser/currentUser.ts";
import { useQuery } from "@tanstack/react-query";
import { hour } from "../../../utils/timeUtils.ts";

interface Response {
  data?: {
    submissions: Submission[];
  } | null;
  error?: PostgrestError | null;
}

async function fetchRoundSubmissionsFn(roundId: string | null | undefined) {
  if (!roundId) {
    return [];
  }
  try {
    const response = await supabase.functions.invoke(
      "fetch-round-submissions",
      { body: { roundId } },
    );
    const { data, error } = response as Response;
    if (error) {
      throw new Error(`${error.code}: ${error.message}`);
    }
    return data?.submissions ?? [];
  } catch (e) {
    console.error((e as Error).message);
    return [];
  }
}

export function useRoundSubmissions(roundId: string | null | undefined) {
  const { data: currentUser } = useCurrentUser();

  return useQuery({
    queryKey: ["roundSubmissions", roundId, currentUser?.id],
    queryFn: () => fetchRoundSubmissionsFn(roundId),
    staleTime: hour,
  });
}
