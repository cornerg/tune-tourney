import SubmissionEdit from "../rounds/submitting/SubmissionEdit.tsx";
import React from "react";
import type { Submission } from "../../../models/types/tables.ts";
import {
  allMusicPlatforms,
  getMusicPlatform,
} from "../../../models/types/MusicPlatform.ts";
import { MOCK_SUBMISSIONS } from "../../../models/mockData/mockSubmissions.ts";

export default function UISubmission() {
  const [mySubmission, setMySubmission] = React.useState<Partial<Submission>>(
    {},
  );
  const [url, setUrl] = React.useState<string>("");

  const handledSubmission = React.useRef<string>("");

  const savedData = React.useMemo(() => MOCK_SUBMISSIONS[0], []);

  // When the submission is loaded (or the ID changes), preset the URL so the video displays
  React.useEffect(() => {
    const newDataString = savedData?.id ?? "";
    if (handledSubmission.current !== newDataString) {
      handledSubmission.current = newDataString;
      setMySubmission(savedData);
      let newSavedUrl = "";
      if (savedData.media_id && savedData.platform) {
        const urlTemplate = getMusicPlatform(savedData.platform)?.urlTemplate;
        if (urlTemplate) {
          newSavedUrl = urlTemplate.replace("<media_id>", savedData.media_id);
        }
      }
      setUrl(newSavedUrl);
    }
  }, [savedData]);

  const canSaveSubmission = React.useMemo(() => {
    if (!mySubmission?.media_id || !mySubmission?.platform) return false;
    return mySubmission.media_id !== savedData?.media_id;
  }, [mySubmission, savedData]);

  const submissionError = React.useMemo(() => {
    if (!url) return;
    if (!allMusicPlatforms.find((plat) => url.match(plat.pattern)?.[0])) {
      return "Unrecognized URL format.";
    }
  }, [url]);

  return (
    <SubmissionEdit
      data={mySubmission}
      setData={setMySubmission}
      url={url}
      setUrl={setUrl}
      canSave={canSaveSubmission}
      error={submissionError}
    />
  );
}
