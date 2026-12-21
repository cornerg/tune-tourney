import { createFileRoute, redirect } from "@tanstack/react-router";
import { supabase } from "../../integrations/supabase/supabase.ts";

const uuidRegex = new RegExp(
  /(?<=^)new(?=$)|(?<=^)\w{8}-\w{4}-\w{4}-\w{4}-\w{12}(?=$)/,
  "g",
);

function PageRound() {
  const { roundId } = Route.useParams();
  return <div>{roundId}</div>;
}

export const Route = createFileRoute("/(authenticated)/round/$roundId")({
  beforeLoad: async (context) => {
    const { data: session } = await supabase.auth.getUser();
    const roundId = context.params?.roundId ?? "";
    if (!session.user?.id || !roundId?.match(uuidRegex)?.[0]) {
      throw redirect({ to: "/" });
    }
  },
  component: PageRound,
});
