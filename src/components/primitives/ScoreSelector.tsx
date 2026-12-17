import TTButton from "./TTButton.tsx";
import { FaArrowDown, FaArrowUp } from "react-icons/fa6";
import React from "react";
import { cn } from "../../utils/styleUtils.ts";

interface Props {
  score: number;
  maxScore: number;
  setScore: React.Dispatch<React.SetStateAction<number>>;
}

export default function ScoreSelector({ score, maxScore, setScore }: Props) {
  const isHovering = React.useRef<boolean>(false);
  const hasSetKeyListener = React.useRef<boolean>(false);
  const holdTimeoutId = React.useRef<number>(-1);
  const holdIntervalId = React.useRef<number>(-1);

  const numbers = React.useMemo(() => {
    const list: number[] = [];
    for (let i = 0; i <= maxScore; i++) {
      list.push(maxScore - i);
    }
    return list;
  }, [maxScore]);

  const renderNumbers = React.useMemo(() => {
    return numbers.filter((num) => [score - 1, score, score + 1].includes(num));
  }, [score, numbers]);

  const sliderOffset = React.useMemo(() => {
    return 0 - score * 48;
  }, [score]);

  // Add and remove listener for key presses to set scores directly
  React.useEffect(() => {
    function handleKeyUp(event: KeyboardEvent) {
      try {
        const target = event.target as HTMLElement;
        if (target?.tagName?.toLowerCase() === "body" && isHovering.current) {
          if (event.key === "ArrowUp" || event.key === "ArrowDown") {
            const up = event.key === "ArrowUp";
            setScore((current) => {
              const newScore = up ? current + 1 : current - 1;
              return Math.min(Math.max(newScore, 0), maxScore);
            });
          } else {
            const number = Number(event.key);
            if (!isNaN(number)) {
              setScore(Math.min(Math.max(number, 0), maxScore));
            }
          }
        }
      } catch (error) {
        console.error("Error handling key for score: ", error);
      }
    }
    if (!hasSetKeyListener.current) {
      hasSetKeyListener.current = true;
      document.addEventListener("keyup", handleKeyUp, true);
    }
    return () => {
      document.removeEventListener("keyup", handleKeyUp);
    };
  }, [maxScore, setScore]);

  const onButtonPress = React.useCallback(
    (up: boolean) => {
      let changeAmount = up ? 1 : -1;
      setScore(
        up
          ? Math.min(score + changeAmount, maxScore)
          : Math.max(score + changeAmount, 0),
      );

      if (holdTimeoutId.current >= 0) {
        clearTimeout(holdTimeoutId.current);
      }
      if (holdIntervalId.current >= 0) {
        clearInterval(holdIntervalId.current);
      }

      if (typeof window === "undefined") return;
      holdTimeoutId.current = window.setTimeout(() => {
        holdTimeoutId.current = 0;
        if (holdIntervalId.current) {
          clearInterval(holdIntervalId.current);
        }
        holdIntervalId.current = window.setInterval(() => {
          changeAmount = up ? changeAmount + 1 : changeAmount - 1;
          const newScore = score + changeAmount;
          if ((up && newScore > maxScore) || (!up && newScore < 0)) {
            if (holdIntervalId.current) {
              clearInterval(holdIntervalId.current);
              holdIntervalId.current = 0;
            }
          } else {
            setScore(newScore);
          }
        }, 125);
      }, 320);
    },
    [maxScore, score, setScore],
  );

  const onButtonRelease = React.useCallback(() => {
    if (holdTimeoutId.current) {
      clearTimeout(holdTimeoutId.current);
      holdTimeoutId.current = 0;
    }
    if (holdIntervalId.current) {
      clearInterval(holdIntervalId.current);
      holdIntervalId.current = 0;
    }
  }, []);

  return (
    <div
      className="row w-max h-max items-center gap-1"
      onMouseEnter={() => (isHovering.current = true)}
      onMouseLeave={() => (isHovering.current = false)}
    >
      <TTButton
        height={48}
        disabled={score <= 0}
        className="w-12 h-12 px-0 py-0 bg-orange-700 border-orange-900"
        onMouseDown={() => onButtonPress(false)}
        onMouseUp={() => onButtonRelease()}
        onMouseLeave={() => onButtonRelease()}
      >
        <FaArrowDown size={36} className="w-9 h-9 text-white" />
      </TTButton>

      <div className="relative row w-10 h-12 justify-center items-center overflow-hidden">
        <div
          className="absolute top-0 left-0 w-full h-2.5 z-2"
          style={{ background: "linear-gradient(180deg, white, transparent)" }}
        />

        <div
          className="absolute column items-center left-0 w-10 gap-0"
          style={{
            transition: "bottom 200ms ease",
            bottom: `${sliderOffset}px`,
          }}
        >
          {numbers.map((num) => {
            return (
              <p
                key={`number-${num}`}
                className={cn(
                  "w-10 h-12 text-center text-4xl font-bold text-primary-600 tracking-tighter leading-12",
                  {
                    "opacity-0": !renderNumbers.includes(num),
                  },
                )}
              >
                {num}
              </p>
            );
          })}
        </div>

        <div
          className="absolute bottom-0 left-0 w-full h-2.5 z-2"
          style={{ background: "linear-gradient(0, white, transparent)" }}
        />
      </div>

      <TTButton
        height={48}
        disabled={score >= maxScore}
        className="w-12 h-12 px-0 py-0 bg-green-700 border-green-900"
        onMouseDown={() => onButtonPress(true)}
        onMouseUp={() => onButtonRelease()}
        onMouseLeave={() => onButtonRelease()}
      >
        <FaArrowUp size={36} className="w-9 h-9 text-white" />
      </TTButton>
    </div>
  );
}
