import type { Submission, Vote } from "../../../../models/types/tables.ts";
import EmbedYouTube from "../../../embeds/EmbedYouTube.tsx";
import React from "react";
import {
  getMusicPlatform,
  platformYouTube,
} from "../../../../models/types/MusicPlatform.ts";
import EmbedSpotify from "../../../embeds/EmbedSpotify.tsx";
import TTInput from "../../../primitives/TTInput.tsx";
import ScoreSelector from "../../../primitives/ScoreSelector.tsx";
import { useBreakpoints } from "../../../../hooks/useBreakpoints.ts";
import { cn } from "../../../../utils/styleUtils.ts";
import TTCard from "../../../primitives/TTCard.tsx";
import EmbedPlaceholder from "../../../embeds/EmbedPlaceholder.tsx";

const BASE_VOTE: Partial<Vote> = {
  score: 0,
  comment: "",
};

interface Props {
  submission: Submission;
  vote?: Partial<Vote>;
  onChange: (vote: Partial<Vote>) => void;
}
export default function SubmissionVote({ submission, vote, onChange }: Props) {
  const { isMobile } = useBreakpoints();

  const platform = React.useMemo(() => {
    return getMusicPlatform(submission.platform) ?? platformYouTube;
  }, [submission.platform]);

  const handleChange = React.useCallback(
    (newData: Partial<Vote>) => {
      onChange({
        ...BASE_VOTE,
        ...vote,
        submission_id: submission.id,
        round_id: submission.round_id,
        ...newData,
      });
    },
    [onChange, submission, vote],
  );

  return (
    <TTCard
      column={isMobile}
      row={!isMobile}
      className={cn("flex-wrap", {
        "pr-4": !isMobile,
        "pr-3": isMobile,
      })}
    >
      {!!submission?.media_id && platform.key === "youtube" && (
        <EmbedYouTube embedId={submission.media_id ?? ""} />
      )}

      {!!submission?.media_id && platform.key === "spotify" && (
        <EmbedSpotify embedId={submission.media_id ?? ""} />
      )}

      {(!submission?.media_id || !platform?.key) && <EmbedPlaceholder />}

      <div className="column w-full min-w-3xs flex-1 gap-4 justify-between pb-1">
        <div className="column w-full flex-1 gap-2">
          {!!submission?.comment && (
            <p>
              <strong className="text-gray-800 font-medium">Submitter: </strong>
              "{submission.comment}"
            </p>
          )}

          <TTInput
            value={vote?.comment ?? ""}
            onChange={(e) => handleChange({ comment: e.target.value })}
            placeholder="Comment on this music..."
          />
        </div>

        <div className="row w-full h-max justify-end">
          <ScoreSelector
            score={vote?.score ?? 0}
            maxScore={10}
            setScore={(value) => handleChange({ score: value })}
          />
        </div>
      </div>
    </TTCard>
  );
}
