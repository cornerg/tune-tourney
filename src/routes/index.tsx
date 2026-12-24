import { createFileRoute } from "@tanstack/react-router";
import { cn } from "../utils/styleUtils.ts";
import { useBreakpoints } from "../hooks/useBreakpoints.ts";
import { useCurrentUser } from "../api/queries/currentUser/currentUser.ts";
import { useTourneys } from "../api/queries/tourney/fetchTourneys.ts";
import IndexActive from "../components/modules/index/IndexActive.tsx";
import IndexNew from "../components/modules/index/IndexNew.tsx";
import IndexLoggedOut from "../components/modules/index/IndexLoggedOut.tsx";

function Index() {
  const { isMobile } = useBreakpoints();
  const { data: currentUser } = useCurrentUser();
  const { data: tourneys } = useTourneys();

  return (
    <div className={cn("column w-full gap-8", { "p-2": !isMobile })}>
      {!!currentUser?.id && !!tourneys?.length && (
        <IndexActive currentUser={currentUser} tourneys={tourneys} />
      )}

      {!!currentUser?.id && !tourneys?.length && <IndexNew />}

      {!currentUser?.id && <IndexLoggedOut />}
    </div>
  );
}

export const Route = createFileRoute("/")({
  component: Index,
});
