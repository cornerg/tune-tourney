import type { Tourney } from "../../../models/types/tables.ts";
import React from "react";
import TTInput from "../../primitives/TTInput.tsx";
import TTSelect, { type TTSelectItem } from "../../primitives/TTSelect.tsx";
import { cn } from "../../../utils/styleUtils.ts";
import { useBreakpoints } from "../../../hooks/useBreakpoints.ts";
import { useBlocker } from "@tanstack/react-router";

const roundsOptions: TTSelectItem[] = [
  { value: "1", label: "1" },
  { value: "3", label: "3" },
  { value: "5", label: "5" },
  { value: "8", label: "8" },
  { value: "12", label: "12" },
];

interface Props {
  tourney: Partial<Tourney>;
  setTourney: React.Dispatch<React.SetStateAction<Partial<Tourney>>>;
  existingRounds: number;
}
export default function TourneyEdit({
  tourney,
  setTourney,
  existingRounds,
}: Props) {
  const { isMobile } = useBreakpoints();

  const onEdit = React.useCallback(
    (newData: Partial<Tourney>) => {
      setTourney({ ...tourney, ...newData });
    },
    [setTourney, tourney],
  );

  const filteredRoundOptions = React.useMemo(() => {
    return roundsOptions.filter((option) => {
      const count = parseInt(option.value ?? "0");
      return !isNaN(count) && count > 0 && count >= existingRounds;
    });
  }, [existingRounds]);

  useBlocker({
    shouldBlockFn: () => {
      const hasData = !!tourney?.title || !!tourney?.description;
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
      <div className="row w-full row justify-between flex-wrap">
        <div className="column w-full flex-1 min-w-56 gap-0">
          <label htmlFor="tourney-title">Title</label>
          <TTInput
            id="tourney-title"
            className="w-full max-w-72"
            placeholder="Title..."
            maxLength={32}
            value={tourney?.title ?? ""}
            onChange={(e) => onEdit({ title: e.target.value })}
          />
        </div>

        <div className="column w-full flex-1 min-w-16 gap-0">
          <label htmlFor="tourney-rounds">Rounds</label>
          <TTSelect
            id="tourney-rounds"
            className="w-full max-w-32"
            items={filteredRoundOptions}
            value={tourney?.round_count?.toString() ?? ""}
            onChange={(value) => {
              console.log("onChange: ", value, typeof value);
              onEdit({ round_count: parseInt(value) });
            }}
          />
        </div>
      </div>

      <div className="column w-full flex-1 min-w-56 gap-0">
        <label htmlFor="tourney-description">Description</label>
        <TTInput
          id="tourney-description"
          className="w-full"
          placeholder="Describe the tourney..."
          value={tourney?.description ?? ""}
          onChange={(e) => onEdit({ description: e.target.value })}
        />
      </div>
    </form>
  );
}
