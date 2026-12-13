import type {Submission} from "../../../../models/types/tables.ts";
import React from "react";
import {getMusicPlatform, platformYouTube} from "../../../../models/types/MusicPlatform.ts";
import TTCard from "../../../primitives/TTCard.tsx";
import EmbedYouTube from "../../../embeds/EmbedYouTube.tsx";
import EmbedSpotify from "../../../embeds/EmbedSpotify.tsx";
import EmbedPlaceholder from "../../../embeds/EmbedPlaceholder.tsx";

interface Props {
  submission: Submission;
}
export default function SubmissionReview({ submission }: Props) {
  const platform = React.useMemo(() => {
    return getMusicPlatform(submission.platform) ?? platformYouTube;
  }, [submission.platform]);

  return (
    <TTCard className="w-max h-max min-h-46.5 p-2 justify-center items-center">
      {!!submission?.media_id && platform.key === "youtube" && (
        <EmbedYouTube embedId={submission.media_id ?? ""} />
      )}

      {!!submission?.media_id && platform.key === "spotify" && (
        <EmbedSpotify embedId={submission.media_id ?? ""} />
      )}

      {(!submission?.media_id || !platform?.key) && (
        <EmbedPlaceholder />
      )}
    </TTCard>
  )
}