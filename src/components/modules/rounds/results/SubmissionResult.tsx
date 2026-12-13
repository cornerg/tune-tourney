import type {Submission, Vote} from "../../../../models/types/tables.ts";
import {cn} from "../../../../utils/styleUtils.ts";
import {useBreakpoints} from "../../../../hooks/useBreakpoints.ts";
import TTCard from "../../../primitives/TTCard.tsx";
import React from "react";

interface Props {
  submission: Submission & { votes?: Vote[], score?: number };
  placement: number;
}
export default function SubmissionResult({ submission, placement }: Props) {
  const { isMobile } = useBreakpoints();
  
  const comments = React.useMemo(() => {
    return (submission.votes ?? [])
      .map((vote) => vote?.comment)
      .filter((com) => typeof com === "string" && (com.trim()).length > 0) as string[];
  }, [submission]);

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
      direction={isMobile ? "column" : "row"}
      className={cn(
        "w-full min-h-32 border-b-5",
        {
          "pr-4": !isMobile,
          "pr-3": isMobile,
        },
      )}
      style={{
        boxShadow: `2px 3px rgba(0, 0, 0, 0.3)`,
        ...placementStyles,
      }}
    >
      <p>{placement}: </p>
      <p>{submission.score}</p>
      <p>{comments.length}</p>
    </TTCard>
  )
}