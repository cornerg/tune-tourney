import {
  createFileRoute,
  Link,
  redirect,
  useNavigate,
} from "@tanstack/react-router";
import { supabase } from "../../integrations/supabase/supabase.ts";
import { useRounds } from "../../api/queries/round/fetchRounds.ts";
import { useTourneys } from "../../api/queries/tourney/fetchTourneys.ts";
import React from "react";
import type { Round } from "../../models/types/tables.ts";
import { useTourneyUsers } from "../../api/queries/tourneyUser/fetchTourneyUsers.ts";
import { useCurrentUser } from "../../api/queries/currentUser/currentUser.ts";
import TTButton from "../../components/primitives/TTButton.tsx";
import { cn } from "../../utils/styleUtils.ts";
import { useBreakpoints } from "../../hooks/useBreakpoints.ts";
import TTCard from "../../components/primitives/TTCard.tsx";
import RoundView from "../../components/modules/rounds/RoundView.tsx";
import RoundEngage from "../../components/modules/rounds/RoundEngage.tsx";
import { useRoundSubmissions } from "../../api/queries/submission/fetchRoundSubmissions.ts";
import { useRoundVotes } from "../../api/queries/vote/fetchRoundVotes.ts";
import RoundEdit from "../../components/modules/rounds/RoundEdit.tsx";
import { useSaveRound } from "../../hooks/useSaveRound.ts";
import TTDialog from "../../components/primitives/TTDialog.tsx";
import DialogConfirmAdvance from "../../components/dialogs/DialogConfirmAdvance.tsx";
import {
  roundStatusClosed,
  roundStatusPending,
} from "../../models/types/RoundStatus.ts";
import { FaArrowLeft } from "react-icons/fa6";

const uuidRegex = new RegExp(
  /(?<=^)new(?=$)|(?<=^)\w{8}-\w{4}-\w{4}-\w{4}-\w{12}(?=$)/,
  "g",
);

const DEFAULT_DATA: Partial<Round> = {
  title: "",
  description: "",
};

function PageRound() {
  const [editedRound, setEditedRound] =
    React.useState<Partial<Round>>(DEFAULT_DATA);
  const [editing, setEditing] = React.useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = React.useState<boolean>(false);
  const [showAdvanceDialog, setShowAdvanceDialog] =
    React.useState<boolean>(false);

  const { roundId } = Route.useParams();
  const { isMobile } = useBreakpoints();
  const navigate = useNavigate();
  const { data: rounds, isFetching } = useRounds();
  const { data: tourneys, isFetching: isTourneysFetching } = useTourneys();
  const { data: currentUser } = useCurrentUser();
  const { data: submissions } = useRoundSubmissions(roundId);
  const { data: votes } = useRoundVotes(roundId);
  const { save } = useSaveRound();

  const round = React.useMemo(() => {
    if (roundId === "new" || isFetching) {
      return null;
    }
    return rounds?.find((r) => r.id === roundId) ?? null;
  }, [isFetching, roundId, rounds]);

  const tourney = React.useMemo(() => {
    if (!round?.tourney_id || isTourneysFetching) {
      return null;
    }
    return tourneys?.find((t) => t.id === round.tourney_id) ?? null;
  }, [isTourneysFetching, round, tourneys]);

  const areOtherRoundsActive = React.useMemo(() => {
    if (!round?.tourney_id || (round.status ?? 0) !== 0) return false;
    const otherRounds =
      [...(rounds ?? [])].filter(
        (r) => r.tourney_id === round.tourney_id && r.id !== roundId,
      ) ?? [];
    return !!otherRounds.find(
      (r) =>
        r.status > roundStatusPending.number &&
        r.status < roundStatusClosed.number,
    )?.id;
  }, [round, roundId, rounds]);

  const { data: allMembers } = useTourneyUsers(round?.tourney_id);

  // When the source round changes, update the editable round
  React.useEffect(() => {
    if ((round?.id ?? "") !== (editedRound.id ?? "")) {
      if (round?.id) {
        setEditedRound({ ...round });
      } else {
        setEditedRound({ ...DEFAULT_DATA });
      }
    }
  }, [editedRound, round]);

  const isOrganizer = React.useMemo(() => {
    return !!allMembers?.find(
      (user) =>
        user.user_id?.id === currentUser?.id &&
        user.tourney_id === round?.tourney_id,
    )?.is_owner;
  }, [allMembers, currentUser, round]);

  const isNew = React.useMemo(() => {
    return roundId === "new";
  }, [roundId]);

  const canSubmit = React.useMemo(() => {
    const hasChanged =
      editedRound.title !== round?.title ||
      editedRound.description !== round?.description;
    return (
      editedRound.title &&
      editedRound.title.length <= 32 &&
      hasChanged &&
      !isSubmitting
    );
  }, [editedRound, isSubmitting, round]);

  const handleCancel = React.useCallback(async () => {
    if (isNew) {
      await navigate({ to: "/" });
    } else {
      setEditing(false);
      setEditedRound({ ...(round ?? DEFAULT_DATA) });
    }
  }, [isNew, navigate, round]);

  const handleSubmit = React.useCallback(async () => {
    if (canSubmit) {
      setIsSubmitting(true);
      const savedRound = await save({ ...editedRound });
      setIsSubmitting(false);
      setEditing(false);
      if (savedRound?.id) {
        setEditedRound({ ...(savedRound ?? DEFAULT_DATA) });
        if (roundId !== savedRound.id) {
          await navigate({
            to: "/round/$roundId",
            params: { roundId: savedRound.id },
          });
        }
      }
    }
  }, [canSubmit, editedRound, navigate, roundId, save]);

  return (
    <div className="column w-full gap-4">
      <div className="row w-full justify-between gap-4 items-end">
        <div className="column w-max gap-1 pt-2.5">
          <h1 className="w-max leading-none">
            {isNew
              ? "New Round"
              : editing
                ? `Edit ${round?.title ?? "Round"}`
                : (round?.title ?? "")}
          </h1>

          <Link
            to={round?.tourney_id ? "/tourney/$tourneyId" : "/"}
            params={
              round?.tourney_id ? { tourneyId: round.tourney_id } : undefined
            }
            from="/round/$roundId"
            className="group row w-max items-center gap-2 text-gray-500 hover:text-primary"
          >
            <FaArrowLeft
              size={18}
              className={cn(
                "w-4.5 h-4.5 shrink-0 text-inherit ml-1 -mr-1 group-hover:-ml-1 group-hover:mr-1",
              )}
              style={{
                transition:
                  "color 150ms ease, margin-left 250ms ease, margin-right 250ms ease",
              }}
            />
            <h4 className="w-max leading-none text-inherit group-hover:underline">
              {isTourneysFetching
                ? "Loading tourney..."
                : (tourney?.title ?? "Unnamed Tourney")}
            </h4>
          </Link>
        </div>

        <div className="row w-max h-max gap-4 items-center flex-wrap">
          {(isNew || editing) && (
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

          {!!round?.id && !editing && isOrganizer && (
            <>
              <TTButton
                buttonType="secondary"
                className={cn({ "w-18": !isMobile })}
                onClick={() => {
                  setEditedRound({ ...round });
                  setEditing(true);
                }}
              >
                EDIT
              </TTButton>

              {round.status < roundStatusClosed.number && (
                <TTButton
                  className={cn({ "w-24": !isMobile })}
                  disabled={areOtherRoundsActive}
                  aria-disabled={areOtherRoundsActive}
                  onClick={() => {
                    setShowAdvanceDialog(true);
                  }}
                >
                  {round.status <= 0 ? "START" : "ADVANCE"}
                </TTButton>
              )}
            </>
          )}
        </div>
      </div>

      <TTCard column className="min-h-16">
        {!isNew && !editing && !!round?.id && (
          <RoundView
            round={round}
            allMembers={allMembers}
            submissions={submissions ?? []}
            votes={votes ?? []}
          />
        )}

        {(isNew || editing) && (
          <RoundEdit round={editedRound} setRound={setEditedRound} />
        )}
      </TTCard>

      {!!round?.id && !editing && (
        <RoundEngage
          round={round}
          submissions={submissions ?? []}
          votes={votes ?? []}
        />
      )}

      <TTDialog
        isOpen={showAdvanceDialog}
        onOpenChange={(newState) => {
          if (!newState) {
            setShowAdvanceDialog(false);
          }
        }}
        title={(round?.status ?? 0) <= 0 ? "Start Round? " : "Advance Round?"}
        width={420}
        allowClose={!isSubmitting}
      >
        {!!round?.id && (
          <DialogConfirmAdvance
            round={round}
            members={allMembers ?? []}
            submissions={submissions ?? []}
            votes={votes ?? []}
            onClose={() => setShowAdvanceDialog(false)}
            submitting={isSubmitting}
            setSubmitting={setIsSubmitting}
          />
        )}
      </TTDialog>
    </div>
  );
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
