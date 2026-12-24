import { createFileRoute, redirect, useNavigate } from "@tanstack/react-router";
import { supabase } from "../../integrations/supabase/supabase.ts";
import React from "react";
import TTCard from "../../components/primitives/TTCard.tsx";
import type { Tourney } from "../../models/types/tables.ts";
import TourneyEdit from "../../components/modules/tourney/TourneyEdit.tsx";
import TTButton from "../../components/primitives/TTButton.tsx";
import { cn } from "../../utils/styleUtils.ts";
import { useBreakpoints } from "../../hooks/useBreakpoints.ts";
import { useCurrentUser } from "../../api/queries/currentUser/currentUser.ts";
import { useTourneys } from "../../api/queries/tourney/fetchTourneys.ts";
import TourneyView from "../../components/modules/tourney/TourneyView.tsx";
import { useSaveTourney } from "../../hooks/useSaveTourney.ts";
import { useTourneyUsers } from "../../api/queries/tourneyUser/fetchTourneyUsers.ts";
import { useRounds } from "../../api/queries/round/fetchRounds.ts";
import TourneyRounds from "../../components/modules/tourney/TourneyRounds.tsx";
import { roundStatusClosed } from "../../models/types/RoundStatus.ts";
import TourneyStandings from "../../components/modules/tourney/TourneyStandings.tsx";

const uuidRegex = new RegExp(
  /(?<=^)new(?=$)|(?<=^)\w{8}-\w{4}-\w{4}-\w{4}-\w{12}(?=$)/,
  "g",
);

const DEFAULT_DATA: Partial<Tourney> = {
  title: "",
  description: "",
  round_count: 3,
};

function PageTourney() {
  const [editingTourney, setEditingTourney] =
    React.useState<Partial<Tourney>>(DEFAULT_DATA);
  const [edit, setEdit] = React.useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = React.useState<boolean>(false);

  const { tourneyId } = Route.useParams();
  const { isMobile } = useBreakpoints();
  const navigate = useNavigate();
  const { data: currentUser } = useCurrentUser();
  const { data: tourneys, isFetching } = useTourneys();
  const { data: allRounds } = useRounds();
  const { data: allMembers } = useTourneyUsers(tourneyId);
  const { save } = useSaveTourney();

  const tourney = React.useMemo(() => {
    if (tourneyId === "new" || isFetching) {
      return null;
    }
    return tourneys?.find((t) => t.id === tourneyId) ?? null;
  }, [isFetching, tourneyId, tourneys]);

  // When the source tourney changes, update the editing tourney
  React.useEffect(() => {
    if ((tourney?.id ?? "") !== (editingTourney.id ?? "")) {
      if (tourney?.id) {
        setEditingTourney({ ...tourney });
      } else {
        setEditingTourney({ ...DEFAULT_DATA });
      }
    }
  }, [editingTourney, tourney]);

  const isOrganizer = React.useMemo(() => {
    return !!allMembers?.find(
      (user) =>
        user.user_id?.id === currentUser?.id && user.tourney_id === tourneyId,
    )?.is_owner;
  }, [allMembers, currentUser, tourneyId]);

  const isNew = React.useMemo(() => {
    return tourneyId === "new";
  }, [tourneyId]);

  const rounds = React.useMemo(() => {
    if (!tourney?.id) return [];
    return [...(allRounds ?? [])].filter(
      (round) => round.tourney_id === tourneyId,
    );
  }, [allRounds, tourney?.id, tourneyId]);

  const existingRounds = React.useMemo(() => {
    return rounds?.length ?? 0;
  }, [rounds]);

  const canSubmit = React.useMemo(() => {
    const hasChanged =
      editingTourney.title !== tourney?.title ||
      editingTourney.round_count !== tourney?.round_count ||
      editingTourney.description !== tourney?.description;
    return (
      editingTourney.title &&
      editingTourney.title.length <= 32 &&
      editingTourney.round_count &&
      editingTourney.round_count > 0 &&
      hasChanged &&
      !isSubmitting
    );
  }, [editingTourney, isSubmitting, tourney]);

  const handleCancel = React.useCallback(async () => {
    if (isNew) {
      await navigate({ to: "/" });
    } else {
      setEdit(false);
      setEditingTourney({ ...(tourney ?? DEFAULT_DATA) });
    }
  }, [isNew, navigate, tourney]);

  const handleSubmit = React.useCallback(async () => {
    if (canSubmit && currentUser?.id) {
      setIsSubmitting(true);
      const savedTourney = await save(currentUser.id, editingTourney);
      setIsSubmitting(false);
      setEdit(false);
      if (savedTourney?.id) {
        setEditingTourney({ ...(savedTourney ?? DEFAULT_DATA) });
        if (tourneyId !== savedTourney.id) {
          await navigate({
            to: "/tourney/$tourneyId",
            params: { tourneyId: savedTourney.id },
          });
        }
      }
    }
  }, [canSubmit, currentUser, editingTourney, navigate, save, tourneyId]);

  return (
    <div className="column w-full gap-4">
      <div className="row w-full justify-between gap-4 items-end">
        <h1 className="w-max">
          {isNew
            ? "New Tourney"
            : edit
              ? `Edit ${tourney?.title ?? "Tourney"}`
              : (tourney?.title ?? "")}
        </h1>

        <div className="row w-max h-max gap-4 items-center flex-wrap">
          {(isNew || edit) && (
            <>
              <TTButton
                buttonType="secondary"
                className={cn({ "w-24": !isMobile })}
                onClick={() => void handleCancel()}
              >
                CANCEL
              </TTButton>

              <TTButton
                className={cn({ "w-24": !isMobile })}
                disabled={!canSubmit}
                onClick={() => void handleSubmit()}
              >
                SAVE
              </TTButton>
            </>
          )}

          {!!tourney?.id && !edit && isOrganizer && (
            <>
              <TTButton
                className={cn({ "w-18": !isMobile })}
                onClick={() => {
                  setEditingTourney({ ...tourney });
                  setEdit(true);
                }}
              >
                EDIT
              </TTButton>
            </>
          )}
        </div>
      </div>

      <TTCard>
        {!isNew && !edit && !!tourney && (
          <TourneyView
            tourney={tourney}
            allMembers={allMembers}
            isOrganizer={isOrganizer}
          />
        )}

        {(isNew || edit) && (
          <TourneyEdit
            tourney={editingTourney}
            setTourney={setEditingTourney}
            existingRounds={existingRounds}
          />
        )}
      </TTCard>

      {!!tourneyId &&
        !!rounds?.find((r) => (r.status ?? 0) >= roundStatusClosed.number)
          ?.id && <TourneyStandings tourneyId={tourneyId} />}

      {!!tourneyId && !isNew && (
        <TourneyRounds
          allRounds={rounds}
          remaining={Math.max(0, (tourney?.round_count ?? 0) - existingRounds)}
          isOrganizer={isOrganizer}
        />
      )}
    </div>
  );
}

export const Route = createFileRoute("/(authenticated)/tourney/$tourneyId")({
  beforeLoad: async (context) => {
    const { data: session } = await supabase.auth.getUser();
    const tourneyId = context.params?.tourneyId ?? "";
    if (!session.user?.id || !tourneyId?.match(uuidRegex)?.[0]) {
      throw redirect({ to: "/" });
    }
  },
  component: PageTourney,
});
