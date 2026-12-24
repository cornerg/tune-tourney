import { supabase } from "../../../integrations/supabase/supabase.ts";
import type { Vote } from "../../../models/types/tables.ts";
import { useMutation } from "@tanstack/react-query";

interface Input {
  roundId: string;
  userId: string;
  votes: Partial<Vote>[];
}

async function insertVotesFn({ roundId, userId, votes }: Input) {
  if (!roundId || !userId) {
    console.error("Missing round ID or user ID");
    return null;
  }
  try {
    const body = [...votes].map((vote) => ({
      user_id: userId,
      round_id: roundId,
      submission_id: vote.submission_id ?? null,
      score: vote.score ?? 0,
      comment: vote.comment ?? "",
    }));
    const { data, success, error } = await supabase
      .from("Votes")
      .insert([...body])
      .select();
    if (!success) {
      throw new Error(`(${error.code}) ${error.name}: ${error.message}`);
    }
    return data as Vote[] | null;
  } catch (error) {
    console.error("Error saving votes: ", error);
    return null;
  }
}

export function useInsertVotes() {
  return useMutation({
    mutationFn: (data: Input) => insertVotesFn(data),
    onSuccess: (newData, input, _unknown, context) => {
      if (Array.isArray(newData) && input.userId && input.roundId) {
        const queryKey = ["roundVotes", input.roundId, input.userId];
        context.client.setQueryData(queryKey, newData);
      }
    },
  });
}
