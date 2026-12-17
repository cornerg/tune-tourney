import SubmissionVote from "../rounds/voting/SubmissionVote.tsx";
import React from "react";
import { MOCK_SUBMISSIONS } from "../../../models/mockData/mockSubmissions.ts";

export default function UIVoting() {
  const submissions = React.useMemo(() => MOCK_SUBMISSIONS, []);

  return (
    <div className="column w-full gap-4">
      {submissions.map((sub, i) => {
        return (
          <SubmissionVote
            key={`submission-${i}`}
            submission={sub}
            onChangeComment={(val) => console.log(val)}
          />
        );
      })}
    </div>
  );
}
