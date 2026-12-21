import type { Tourney } from "../../../models/types/tables.ts";
import React from "react";
import type { TourneyUserWithUser } from "../../../models/types/tableJoins.ts";
import TourneyUserAvatar from "./TourneyUserAvatar.tsx";
import { useCurrentUser } from "../../../api/queries/currentUser/currentUser.ts";
import { cn } from "../../../utils/styleUtils.ts";
import { useBreakpoints } from "../../../hooks/useBreakpoints.ts";
import TTButton from "../../primitives/TTButton.tsx";
import { useToast } from "../../../state/stores/toastStore.ts";
import { MdRefresh } from "react-icons/md";
import TTDialog from "../../primitives/TTDialog.tsx";
import { toTitleCase } from "../../../utils/textUtils.ts";
import DialogConfirmNewLink from "../../dialogs/DialogConfirmNewLink.tsx";

interface Props {
  tourney: Tourney;
  allMembers: TourneyUserWithUser[] | null | undefined;
  isOrganizer: boolean;
}
export default function TourneyView({
  tourney,
  allMembers,
  isOrganizer,
}: Props) {
  const [generateNewLink, setGenerateNewLink] = React.useState<
    "member" | "organizer" | null
  >(null);
  const { isMobile } = useBreakpoints();
  const { data: currentUser } = useCurrentUser();
  const { showToast } = useToast();

  const organizers = React.useMemo(() => {
    return [...(allMembers ?? [])].filter((user) => user.is_owner);
  }, [allMembers]);

  const members = React.useMemo(() => {
    return [...(allMembers ?? [])].filter((user) => !user.is_owner);
  }, [allMembers]);

  const handleCopy = React.useCallback(
    async (id: string | undefined) => {
      if (!id) return;
      const origin = location.origin;
      const url = `${origin}${origin.endsWith("/") ? "" : "/"}?join=${id}`;
      await navigator.clipboard.writeText(url);
      showToast({
        type: "default",
        title: "Copied",
        message: "The organizer join link has been added to your clipboard.",
      });
    },
    [showToast],
  );

  return (
    <div className={cn("column w-full gap-4 pb-4", { "pl-2 pr-3": !isMobile })}>
      <p className="w-full">{tourney.description}</p>

      <div className="row w-full gap-4">
        <div className="column w-full flex-1 min-w-3xs">
          <h4>Organizers</h4>

          <div className="row w-full min-h-8 flex-1 gap-1 flex-wrap">
            {organizers.map((tourneyUser) => {
              return (
                <TourneyUserAvatar
                  key={tourneyUser.id}
                  tourneyUser={tourneyUser}
                  isLastOrganizer={organizers.length <= 1}
                  isCurrentUserOrganizer={isOrganizer}
                  isSelf={
                    !!(
                      currentUser?.id &&
                      tourneyUser.user_id?.id === currentUser.id
                    )
                  }
                />
              );
            })}
          </div>

          {isOrganizer && (
            <div className="row w-full flex-1 gap-2 items-center my-1">
              <TTButton
                buttonType="secondary"
                className="w-24 min-h-6 text-sm leading-none"
                height={32}
                onClick={() => void handleCopy(tourney.invite_organizer_id)}
              >
                COPY LINK
              </TTButton>

              <TTButton
                buttonType="secondary"
                className="w-8 min-h-6 text-sm leading-none"
                height={32}
                onClick={() => setGenerateNewLink("organizer")}
              >
                <MdRefresh size={22} className="w-5.5 h-5.5 shrink-0" />
              </TTButton>
            </div>
          )}
        </div>

        <div className="column w-full flex-1 min-w-3xs">
          <h4>Members</h4>

          <div className="row w-full min-h-8 flex-1 gap-1 flex-wrap">
            {(members?.length ?? 0) <= 0 && (
              <div className="w-8 h-8 shrink-0 grow-0 rounded-full border-3 border-dashed border-gray-200" />
            )}

            {members.map((tourneyUser) => {
              return (
                <TourneyUserAvatar
                  key={tourneyUser.id}
                  tourneyUser={tourneyUser}
                  isLastOrganizer={false}
                  isCurrentUserOrganizer={isOrganizer}
                  isSelf={
                    !!(
                      currentUser?.id &&
                      tourneyUser.user_id?.id === currentUser.id
                    )
                  }
                />
              );
            })}
          </div>

          {isOrganizer && (
            <div className="row w-full flex-1 gap-2 items-center my-1">
              <TTButton
                buttonType="secondary"
                className="w-24 min-h-6 text-sm leading-none"
                height={32}
                onClick={() => void handleCopy(tourney.invite_member_id)}
              >
                COPY LINK
              </TTButton>

              <TTButton
                buttonType="secondary"
                className="w-8 min-h-6 text-sm leading-none"
                height={32}
                onClick={() => setGenerateNewLink("member")}
              >
                <MdRefresh size={22} className="w-5.5 h-5.5 shrink-0" />
              </TTButton>
            </div>
          )}
        </div>
      </div>

      <TTDialog
        isOpen={!!generateNewLink}
        onOpenChange={(newState) => {
          if (!newState) {
            setGenerateNewLink(null);
          }
        }}
        title={`New ${toTitleCase(generateNewLink)} Link?`}
      >
        <DialogConfirmNewLink
          type={generateNewLink ?? "member"}
          tourneyId={tourney.id}
          onClose={() => setGenerateNewLink(null)}
        />
      </TTDialog>
    </div>
  );
}
