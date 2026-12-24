import type { Submission } from "../../../../models/types/tables.ts";
import SubmissionReview from "./SubmissionReview.tsx";

interface Props {
  submissions: Submission[];
}
export default function RoundReview({ submissions }: Props) {
  return (
    <div className="column w-full gap-3">
      <div className="column w-full gap-0">
        <h2>Review</h2>
        <p className="w-full">
          Feel free to listen to the submissions until voting closes.
        </p>
      </div>

      <div className="row w-full gap-4 flex-wrap">
        {submissions.map((sub) => {
          return <SubmissionReview key={sub.id} submission={sub} />;
        })}
      </div>
    </div>
  );
}
