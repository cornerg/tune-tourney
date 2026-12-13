import SubmissionReview from "../rounds/review/SubmissionReview.tsx";
import React from "react";
import { MOCK_SUBMISSIONS } from "../../../models/mockData/mockSubmissions.ts";

export default function UIReview() {
  const submissions = React.useMemo(() => MOCK_SUBMISSIONS, []);

  return (
    <div className="row w-full gap-4 flex-wrap">
      {submissions.map((sub) => {
        return (
          <SubmissionReview key={sub.id} submission={sub} />
        )
      })}
    </div>
  )
}