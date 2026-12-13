import { createFileRoute } from '@tanstack/react-router'
import React from "react";
import UIBasic from "../components/modules/ui/UIBasic.tsx";
import UITypography from "../components/modules/ui/UITypography.tsx";
import UISubmission from "../components/modules/ui/UISubmission.tsx";
import UIVoting from "../components/modules/ui/UIVoting.tsx";
import TTButton from "../components/primitives/TTButton.tsx";
import UIReview from "../components/modules/ui/UIReview.tsx";
import UIResults from "../components/modules/ui/UIResults.tsx";

type RoundTab = "submit" | "vote" | "review" | "results";
const roundTabs: RoundTab[] = ["submit", "vote", "review", "results"];

function PageUI() {
  const [roundTab, setRoundTab] = React.useState<RoundTab>("submit");

  return (
    <div className="column w-full p-2 gap-8">
      <h3 className="text-primary">Interface Design</h3>

      <UIBasic />
      <UITypography />

      <hr className="w-full text-gray-600" />

      <div className="column w-full gap-4">
        <div className="row w-full items-center gap-4">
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
            )
          })}
        </div>

        {roundTab === "submit" && <UISubmission />}
        {roundTab === "vote" && <UIVoting />}
        {roundTab === "review" && <UIReview />}
        {roundTab === "results" && <UIResults />}
      </div>
    </div>
  )
}

export const Route = createFileRoute('/ui')({
  component: PageUI,
})
