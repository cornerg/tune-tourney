import { cn } from "../../../../utils/styleUtils.ts";
import { useBreakpoints } from "../../../../hooks/useBreakpoints.ts";
import TTCard from "../../../primitives/TTCard.tsx";
import React from "react";
import EmbedYouTube from "../../../embeds/EmbedYouTube.tsx";
import EmbedSpotify from "../../../embeds/EmbedSpotify.tsx";
import EmbedPlaceholder from "../../../embeds/EmbedPlaceholder.tsx";
import {
  getMusicPlatform,
  platformYouTube,
} from "../../../../models/types/MusicPlatform.ts";
import TTAvatar from "../../../primitives/TTAvatar.tsx";
import { findUser } from "../../../../utils/dataUtils.ts";
import SubmissionResultVotes from "./SubmissionResultVotes.tsx";
import { FaArrowUp } from "react-icons/fa";
import type { SubmissionExtended } from "./RoundResults.tsx";
import type { Round } from "../../../../models/types/tables.ts";
import { useTourneyUsers } from "../../../../api/queries/tourneyUser/fetchTourneyUsers.ts";

interface Props {
  round: Round;
  submission: SubmissionExtended;
  placement: number;
}
export default function SubmissionResult({
  round,
  submission,
  placement,
}: Props) {
  const { isMobile } = useBreakpoints();
  const { data: tourneyUsers } = useTourneyUsers(round.tourney_id);

  const platform = React.useMemo(() => {
    return getMusicPlatform(submission.platform) ?? platformYouTube;
  }, [submission.platform]);

  const submitter = React.useMemo(() => {
    return findUser(submission.user_id, tourneyUsers);
  }, [submission, tourneyUsers]);

  const placementStyles: React.CSSProperties = React.useMemo(() => {
    switch (placement) {
      case 1:
        return {
          borderBottomWidth: "10px",
          borderRightWidth: "5px",
          borderColor: "#d5a713",
          boxShadow: "5px 6px rgba(0, 0, 0, 0.1)",
        };
      case 2:
        return {
          borderBottomWidth: "7px",
          borderRightWidth: "4px",
          borderColor: "#acb7ba",
          boxShadow: "4px 5px rgba(0, 0, 0, 0.15)",
        };
      case 3:
        return {
          borderBottomWidth: "5px",
          borderRightWidth: "3px",
          borderColor: "#b1642a",
          boxShadow: "3px 4px rgba(0, 0, 0, 0.3)",
        };
      default:
        return {
          borderBottomWidth: "3px",
          borderRightWidth: "2px",
          borderColor: "var(--color-primary-800)",
          boxShadow: "2px 3px rgba(0, 0, 0, 0.3)",
        };
    }
  }, [placement]);

  return (
    <TTCard
      column={isMobile}
      row={!isMobile}
      className={cn("w-full min-h-32", {
        "pr-4": !isMobile,
        "pr-3": isMobile,
      })}
      style={{
        boxShadow: `2px 3px rgba(0, 0, 0, 0.3)`,
        ...placementStyles,
      }}
    >
      {!!submission?.media_id && platform.key === "youtube" && (
        <EmbedYouTube embedId={submission.media_id ?? ""} />
      )}

      {!!submission?.media_id && platform.key === "spotify" && (
        <EmbedSpotify embedId={submission.media_id ?? ""} />
      )}

      {(!submission?.media_id || !platform?.key) && <EmbedPlaceholder />}

      <div className="column w-full flex-1 gap-2">
        <div className="row w-full justify-between">
          <div className="row w-full flex-1 justify-start items-center gap-2">
            <h2 className="w-max text-2xl">#{placement}</h2>

            {!!submitter && (
              <div className="row w-max items-center gap-1">
                <TTAvatar user={submitter} className="w-6 h-6 text-xs" />
                <p>{submitter.name}</p>
              </div>
            )}
          </div>

          <div className="row w-max gap-1 items-center justify-end">
            <h3 className="w-full min-w-max flex-1 text-end">
              {(submission.score ?? 0).toLocaleString("en-US")}
            </h3>

            <FaArrowUp
              size={16}
              className="w-4 h-4 text-green-700 shrink-0 grow-0"
            />
          </div>
        </div>

        {!!submission.comment?.length && (
          <p className="text-sm leading-tight">{submission.comment}</p>
        )}

        {(submission?.votes?.length ?? 0) > 0 && (
          <SubmissionResultVotes
            members={tourneyUsers ?? []}
            votes={submission.votes}
          />
        )}
      </div>
    </TTCard>
  );
}
