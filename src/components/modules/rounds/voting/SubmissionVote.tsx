import type {Submission} from "../../../../models/types/tables.ts";
import EmbedYouTube from "../../../embeds/EmbedYouTube.tsx";
import React from "react";
import {getMusicPlatform, platformYouTube} from "../../../../models/types/MusicPlatform.ts";
import EmbedSpotify from "../../../embeds/EmbedSpotify.tsx";
import TTInput from "../../../primitives/TTInput.tsx";
import ScoreSelector from "../../../primitives/ScoreSelector.tsx";
import {useBreakpoints} from "../../../../hooks/useBreakpoints.ts";
import {cn} from "../../../../utils/styleUtils.ts";
import {IoMusicalNotes} from "react-icons/io5";
import TTCard from "../../../primitives/TTCard.tsx";

interface Props {
  submission: Submission;
  comment?: string;
  onChangeComment: (comment: string) => void;
}
export default function SubmissionVote({ submission, comment, onChangeComment }: Props) {
  const [score, setScore] = React.useState<number>(0);

  const { isMobile } = useBreakpoints();

  const platform = React.useMemo(() => {
    return getMusicPlatform(submission.platform) ?? platformYouTube;
  }, [submission.platform]);

  const embedSize = React.useMemo(() => {
    if (platform?.key === "spotify") return { width: 288, height: 152 };
    return { width: 288, height: 162 };
  }, [platform?.key]);

  return (
    <TTCard
      direction={isMobile ? "column" : "row"}
      className={cn(
        "flex-wrap",
        {
          "pr-4": !isMobile,
          "pr-3": isMobile,
        }
      )}
    >
      {!!submission?.media_id && platform.key === "youtube" && (
        <EmbedYouTube embedId={submission.media_id ?? ""} {...embedSize} />
      )}

      {!!submission?.media_id && platform.key === "spotify" && (
        <EmbedSpotify embedId={submission.media_id ?? ""} {...embedSize} />
      )}

      {(!submission?.media_id || !platform?.key) && (
        <div
          className="row justify-center items-center rounded-xl"
          style={{
            background: "linear-gradient(45deg, #1C75BC, #33C8B4)",
            ...embedSize,
          }}>
          <IoMusicalNotes size={64} color="white" />
        </div>
      )}

      <div className="column w-full min-w-3xs flex-1 gap-4 justify-between pb-1">
        <div className="column w-full flex-1 gap-2">
          {!!submission?.comment && (
            <p>
              <strong className="text-gray-800 font-medium">Submitter:{" "}</strong>
              "{submission.comment}"
            </p>
          )}

          <TTInput
            value={comment}
            onChange={(e) => onChangeComment(e.target.value)}
            placeholder="Comment on this music..."
          />
        </div>

        <div className="row w-full h-max justify-end">
          <ScoreSelector score={score} maxScore={10} setScore={setScore} />
        </div>
      </div>
    </TTCard>
  )
}
