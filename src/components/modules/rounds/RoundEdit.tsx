import type { Round } from "../../../models/types/tables.ts";
import React from "react";
import { useBreakpoints } from "../../../hooks/useBreakpoints.ts";
import { useBlocker } from "@tanstack/react-router";
import { cn } from "../../../utils/styleUtils.ts";
import TTInput from "../../primitives/TTInput.tsx";

interface Props {
  round: Partial<Round>;
  setRound: React.Dispatch<React.SetStateAction<Partial<Round>>>;
}
export default function RoundEdit({ round, setRound }: Props) {
  const { isMobile } = useBreakpoints();

  const onEdit = React.useCallback(
    (newData: Partial<Round>) => {
      setRound({ ...round, ...newData });
    },
    [round, setRound],
  );

  useBlocker({
    shouldBlockFn: () => {
      const hasData = !!round?.title || !!round?.description;
      if (!hasData) {
        return false;
      }
      const shouldLeave = confirm(
        "Are you sure you want to cancel?\nUnsaved changes will be lost.",
      );
      return !shouldLeave;
    },
  });

  return (
    <form
      className={cn("column w-full gap-4 pb-4", { "pl-2 pr-3": !isMobile })}
    >
      <div className="column w-full flex-1 min-w-56 gap-0">
        <label htmlFor="round-title">Title</label>
        <TTInput
          id="round-title"
          className="w-full max-w-72"
          placeholder="Title..."
          maxLength={32}
          value={round?.title ?? ""}
          onChange={(e) => onEdit({ title: e.target.value })}
        />
      </div>

      <div className="column w-full flex-1 min-w-56 gap-0">
        <label htmlFor="round-description">Description</label>
        <TTInput
          id="round-description"
          className="w-full"
          placeholder="Describe the round..."
          value={round?.description ?? ""}
          onChange={(e) => onEdit({ description: e.target.value })}
        />
      </div>
    </form>
  );
}
