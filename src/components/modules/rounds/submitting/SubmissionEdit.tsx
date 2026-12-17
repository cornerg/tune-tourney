import { cn } from "../../../../utils/styleUtils.ts";
import { useBreakpoints } from "../../../../hooks/useBreakpoints.ts";
import type { Submission } from "../../../../models/types/tables.ts";
import EmbedYouTube from "../../../embeds/EmbedYouTube.tsx";
import EmbedSpotify from "../../../embeds/EmbedSpotify.tsx";
import React from "react";
import {
  allMusicPlatforms,
  getMusicPlatform,
  type MusicPlatformKey,
  platformYouTube,
} from "../../../../models/types/MusicPlatform.ts";
import TTInput from "../../../primitives/TTInput.tsx";
import MediaUrlInput from "../../../primitives/MediaUrlInput.tsx";
import TTButton from "../../../primitives/TTButton.tsx";
import EmbedPlaceholder from "../../../embeds/EmbedPlaceholder.tsx";
import TTCard from "../../../primitives/TTCard.tsx";

interface Props {
  data: Partial<Submission>;
  setData: (newData: Partial<Submission>) => void;
  url?: string;
  setUrl: (newUrl: string) => void;
  canSave?: boolean;
  error?: string;
}
export default function SubmissionEdit({
  data,
  setData,
  url,
  setUrl,
  canSave,
  error,
}: Props) {
  const { isMobile } = useBreakpoints();

  const platform = React.useMemo(() => {
    return getMusicPlatform(data.platform) ?? platformYouTube;
  }, [data.platform]);

  const handleUrl = React.useCallback(
    (url: string) => {
      let mediaId = "";
      let platform: MusicPlatformKey | undefined = undefined;
      for (const checkPlatform of allMusicPlatforms) {
        const foundId = url.match(checkPlatform.pattern)?.[0] ?? "";
        if (foundId) {
          mediaId = foundId;
          platform = checkPlatform.key;
          break;
        }
      }
      setData({ media_id: mediaId, platform });
    },
    [setData],
  );

  return (
    <TTCard
      direction={isMobile ? "column" : "row"}
      className={cn("flex-wrap", {
        "pr-4": !isMobile,
        "pr-3": isMobile,
      })}
    >
      {!!data?.media_id && platform.key === "youtube" && (
        <EmbedYouTube embedId={data.media_id ?? ""} />
      )}

      {!!data?.media_id && platform.key === "spotify" && (
        <EmbedSpotify embedId={data.media_id ?? ""} />
      )}

      {(!data?.media_id || !platform?.key) && <EmbedPlaceholder />}

      <div className="column w-full min-w-3xs flex-1 gap-4 justify-between pb-1">
        <div className="column w-full flex-1 gap-2">
          <MediaUrlInput
            url={url ?? ""}
            setUrl={setUrl}
            updateId={handleUrl}
            platform={platform.key}
            error={error}
          />

          <TTInput
            value={data?.comment}
            onChange={(e) => setData({ ...data, comment: e.target.value })}
            placeholder={
              isMobile
                ? "Include a message..."
                : "Include a message with your submission..."
            }
          />
        </div>

        <div className="row w-full flex-1 justify-end items-end gap-4">
          {!!error && (
            <p className="w-full flex-1 text-red-600 font-medium">{error}</p>
          )}

          <TTButton className="w-28" disabled={!canSave}>
            SAVE
          </TTButton>
        </div>
      </div>
    </TTCard>
  );
}
