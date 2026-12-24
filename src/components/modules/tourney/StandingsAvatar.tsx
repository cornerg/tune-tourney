import TTDropMenu from "../../primitives/dropMenu/TTDropMenu.tsx";
import TTAvatar from "../../primitives/TTAvatar.tsx";
import type { Score } from "../../../models/types/Score.ts";

interface Props {
  score: Score;
}
export default function StandingsAvatar({ score }: Props) {
  return (
    <div className="row w-8 h-8 justify-center items-center shrink-0 grow-0 cursor-pointer">
      <TTDropMenu
        className="min-w-max"
        offset={0}
        options={[
          { type: "label", label: score.user?.name ?? "User" },
          { type: "separator" },
          {
            type: "label",
            label: `score: ${score.score.toLocaleString("en-US")}`,
          },
        ]}
      >
        <TTAvatar key={score.user.id} user={score.user} />
      </TTDropMenu>
    </div>
  );
}
