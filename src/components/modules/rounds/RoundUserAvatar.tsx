import type { TourneyUserWithUser } from "../../../models/types/tableJoins.ts";
import TTDropMenu from "../../primitives/dropMenu/TTDropMenu.tsx";
import TTAvatar from "../../primitives/TTAvatar.tsx";
import React from "react";
import { IoShieldHalfSharp } from "react-icons/io5";

interface Props {
  tourneyUser: TourneyUserWithUser;
}
export default function RoundUserAvatar({ tourneyUser }: Props) {
  const isOrganizer = React.useMemo(() => tourneyUser.is_owner, [tourneyUser]);

  return (
    <div className="relative row w-8 h-8 justify-center items-center shrink-0 grow-0 cursor-pointer">
      <TTDropMenu
        className="min-w-max"
        offset={0}
        options={[
          { type: "label", label: tourneyUser.user_id?.name ?? "User" },
          {
            type: "label",
            label: isOrganizer ? "(organizer)" : "(member)",
            className: "text-xs font-normal",
          },
        ]}
      >
        <TTAvatar key={tourneyUser.id} user={tourneyUser.user_id} />
      </TTDropMenu>

      {isOrganizer && (
        <div className="absolute row w-5 h-5 shrink-0 -bottom-1.25 -right-1.25 p-px justify-center items-center rounded-full bg-white border-l border-t border-gray-500">
          <IoShieldHalfSharp
            size={15}
            className="w-3.75 h-3.75 shrink-0 text-primary-700"
          />
        </div>
      )}
    </div>
  );
}
