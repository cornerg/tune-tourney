import type { RoundStatusIndex } from "../../models/types/RoundStatus.ts";
import { getRoundStatus } from "../../models/types/RoundStatus.ts";
import React from "react";

interface Props {
  statusIndex: RoundStatusIndex;
}
export default function BadgeRoundStatus({ statusIndex }: Props) {
  const status = React.useMemo(() => {
    return getRoundStatus(statusIndex);
  }, [statusIndex]);

  return (
    <div
      className="row w-max h-max px-2 py-0.5 rounded-xl border-2"
      style={{ color: status.color, borderColor: status.color }}
    >
      <p className="text-xs text-inherit font-semibold leading-tight">
        {status.label}
      </p>
    </div>
  );
}
