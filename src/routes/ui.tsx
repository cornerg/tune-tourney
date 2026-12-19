import { createFileRoute } from "@tanstack/react-router";
import React from "react";
import UIBasic from "../components/modules/ui/UIBasic.tsx";
import UITypography from "../components/modules/ui/UITypography.tsx";
import UISubmission from "../components/modules/ui/UISubmission.tsx";
import UIVoting from "../components/modules/ui/UIVoting.tsx";
import TTButton from "../components/primitives/TTButton.tsx";
import UIReview from "../components/modules/ui/UIReview.tsx";
import UIResults from "../components/modules/ui/UIResults.tsx";
import { cn } from "../utils/styleUtils.ts";
import { useBreakpoints } from "../hooks/useBreakpoints.ts";
import UIToast from "../components/modules/ui/UIToast.tsx";
import UILoad from "../components/modules/ui/UILoad.tsx";

type RoundTab = "submit" | "vote" | "review" | "results";
const roundTabs: RoundTab[] = ["submit", "vote", "review", "results"];

function PageUI() {
  const [roundTab, setRoundTab] = React.useState<RoundTab | null>(null);

  const { isMobile } = useBreakpoints();

  return (
    <div className={cn("column w-full gap-8", { "p-2": !isMobile })}>
      <h3 className="text-primary">Interface Design</h3>

      <UIBasic />
      <UITypography />
      <UIToast />
      <UILoad />

      <hr className="w-full text-gray-600" />

      <div className="column w-full gap-4">
        <div className="row w-full items-center gap-4 flex-wrap">
          {roundTabs.map((tab) => {
            return (
              <TTButton
                key={tab}
                className="w-32"
                onClick={() => setRoundTab(tab)}
                disabled={tab === roundTab}
              >
                {tab.toUpperCase()}
              </TTButton>
            );
          })}
        </div>

        {roundTab === "submit" && <UISubmission />}
        {roundTab === "vote" && <UIVoting />}
        {roundTab === "review" && <UIReview />}
        {roundTab === "results" && <UIResults />}
      </div>
    </div>
  );
}

export const Route = createFileRoute("/ui")({
  component: PageUI,
});
