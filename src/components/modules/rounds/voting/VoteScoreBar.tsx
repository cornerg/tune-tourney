import React from "react";
import { cn } from "../../../../utils/styleUtils.ts";
import type { Vote } from "../../../../models/types/tables.ts";

const RANGE_MIN_PERCENT = 0.65;
const RANGE_MAX_PERCENT = 0.8;
const MAX_SCORE = 10;

interface Props extends React.HTMLAttributes<HTMLDivElement> {
  votes: Partial<Vote>[];
  submissionCount: number;
  onValidate: (isValid: boolean) => void;
  isValid: boolean;
}
export default function VoteScoreBar({
  votes,
  submissionCount,
  onValidate,
  isValid,
  className,
  ...props
}: Props) {
  const barMax = React.useMemo(() => {
    return submissionCount * MAX_SCORE;
  }, [submissionCount]);

  const rangeMin = React.useMemo(() => {
    return Math.floor(barMax * RANGE_MIN_PERCENT);
  }, [barMax]);

  const rangeMax = React.useMemo(() => {
    return Math.ceil(barMax * RANGE_MAX_PERCENT);
  }, [barMax]);

  const totalScore = React.useMemo(() => {
    return votes.reduce((prev, cur) => prev + (cur?.score ?? 0), 0);
  }, [votes]);

  const currentPercent = React.useMemo(() => {
    return Math.round((totalScore / barMax) * 100);
  }, [barMax, totalScore]);

  // Validate the score when it changes
  React.useEffect(() => {
    onValidate(totalScore >= rangeMin && totalScore <= rangeMax);
  }, [onValidate, rangeMax, rangeMin, totalScore]);

  return (
    <div
      className={cn("relative column w-full min-h-8 flex-1", className)}
      {...props}
    >
      <div className="absolute left-0 top-1 row w-full flex-1 gap-0 items-start">
        <div
          className="row justify-end bg-transparent shrink-0 grow-0"
          style={{
            width: `${currentPercent}%`,
            transition: "width 150ms ease",
          }}
        >
          <div
            className="column items-center w-max min-w-2.5 gap-0"
            style={{ translate: "50%" }}
          >
            <div
              className={cn(
                "h-0 shrink-0 grow-0 border-l-8 border-l-transparent border-r-8 border-r-transparent border-b-8",
                {
                  "border-b-gray-400": totalScore === 0,
                  "border-b-red-500": !isValid && totalScore !== 0,
                  "border-b-green-800": isValid && totalScore !== 0,
                },
              )}
            />
            <p
              className={cn(
                "w-max text-sm font-medium text-center leading-tight",
                {
                  "text-gray-400": totalScore === 0,
                  "text-red-500": !isValid && totalScore !== 0,
                  "text-green-800": isValid && totalScore !== 0,
                },
              )}
            >
              {totalScore}
            </p>
          </div>
        </div>
      </div>

      <div className="row w-full h-1 rounded-sm bg-gray-300">
        <div
          className="bg-transparent shrink-0 grow-0"
          style={{ width: `${Math.round((rangeMin / barMax) * 100)}%` }}
        />
        <div className="w-full h-full flex-1 bg-green-600 rounded-sm" />
        <div
          className="bg-transparent shrink-0 grow-0"
          style={{
            width: `${Math.round(((barMax - rangeMax) / barMax) * 100)}%`,
          }}
        />
      </div>
    </div>
  );
}
