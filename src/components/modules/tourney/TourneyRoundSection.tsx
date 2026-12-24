import type { Round } from "../../../models/types/tables.ts";
import React from "react";
import RoundCard from "../rounds/RoundCard.tsx";
import { round } from "@floating-ui/utils";
import { FaChevronRight } from "react-icons/fa6";
import RoundCardBlank from "../rounds/RoundCardBlank.tsx";

const EXPAND_DELAY = 500;
const ESTIMATED_CARD_HEIGHT = 80;

interface BaseProps {
  isOrganizer?: boolean;
  openOnLoad?: boolean;
}
interface RealRoundProps extends BaseProps {
  type: "active" | "pending" | "completed";
  rounds?: Round[];
}
interface RemainingRoundProps extends BaseProps {
  type: "blank";
  rounds: number;
}

export default function TourneyRoundSection({
  type,
  rounds,
  isOrganizer,
  openOnLoad,
}: RealRoundProps | RemainingRoundProps) {
  const [expanded, setExpanded] = React.useState<boolean>(openOnLoad ?? false);
  const [isFullyOpen, setIsFullyOpen] = React.useState<boolean>(false);

  const setDefaultExpanded = React.useRef<boolean>(openOnLoad ?? false);

  // When the default expanded value changes, update the state
  React.useEffect(() => {
    if (setDefaultExpanded.current !== (openOnLoad ?? false)) {
      setDefaultExpanded.current = openOnLoad ?? false;
      setExpanded(openOnLoad ?? false);
    }
  }, [openOnLoad]);

  const sortedRounds = React.useMemo(() => {
    if (type === "blank") {
      const list: number[] = [];
      for (let i = 0; i < round.length; i++) {
        list.push(i);
      }
      return list;
    }
    return [...(rounds ?? [])].sort((a, b) => {
      const valA = new Date(a.updated_at).getTime();
      const valB = new Date(b.updated_at).getTime();
      return valB - valA;
    });
  }, [rounds, type]);

  const title = React.useMemo(() => {
    switch (type) {
      case "active":
        return "Active";
      case "pending":
        return "Upcoming";
      case "completed":
        return "Completed";
      default:
        return "Remaining";
    }
  }, [type]);

  const estimatedHeight = React.useMemo(() => {
    if (!rounds) return 0;
    const roundCount = typeof rounds === "number" ? rounds : rounds?.length;
    const gapCount = roundCount - 1;
    return roundCount * ESTIMATED_CARD_HEIGHT + gapCount * 16;
  }, [rounds]);

  const targetHeight = React.useMemo(() => {
    if (isFullyOpen) return "max-content";
    if (expanded) return `${estimatedHeight}px`;
    return "0";
  }, [estimatedHeight, expanded, isFullyOpen]);

  const toggleRounds = React.useCallback(() => {
    const newState = !expanded;
    if (newState) {
      setExpanded(true);
      setTimeout(() => setIsFullyOpen(true), EXPAND_DELAY);
    } else {
      setIsFullyOpen(false);
      setTimeout(() => setExpanded(false), 20);
    }
  }, [expanded]);

  return (
    <div className="column w-full gap-0">
      <div
        className="row w-full gap-2 items-center cursor-pointer"
        onClick={toggleRounds}
      >
        <h4>{title}</h4>

        <FaChevronRight
          size={16}
          className="w-4 h-4 text-gray-600 transition-transform"
          style={{ transform: expanded ? "rotate(90deg)" : "rotate(0)" }}
        />

        <div
          className="w-full h-0.5 flex-1 bg-gray-500"
          style={{
            maxWidth: expanded ? "100%" : "0",
            transition: `max-width ${EXPAND_DELAY}ms ease`,
          }}
        />
      </div>

      <div
        className="column w-full gap-4 h-max shrink-0 overflow-hidden"
        style={{
          minHeight: targetHeight,
          maxHeight: targetHeight,
          marginTop: expanded ? "8px" : "0",
          paddingTop: expanded ? "0" : "8px",
          transition: `min-height ${EXPAND_DELAY}ms ease, max-height ${EXPAND_DELAY}ms ease, margin-top ${EXPAND_DELAY}ms ease, padding-top ${EXPAND_DELAY}ms ease`,
        }}
      >
        {sortedRounds.map((round) => {
          if (typeof round === "number") {
            return (
              <RoundCardBlank
                key={`blank-round-${round}`}
                isOrganizer={isOrganizer}
              />
            );
          } else {
            return <RoundCard key={round.id} round={round} />;
          }
        })}
      </div>
    </div>
  );
}
