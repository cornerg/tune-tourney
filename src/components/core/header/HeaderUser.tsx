import type { User } from "../../../models/types/tables.ts";
import TTDropMenu from "../../primitives/dropMenu/TTDropMenu.tsx";
import TTAvatar from "../../primitives/TTAvatar.tsx";
import { useBreakpoints } from "../../../hooks/useBreakpoints.ts";
import { MdLogout } from "react-icons/md";
import { useAuth } from "../../../hooks/useAuth.ts";
import { useNavigate } from "@tanstack/react-router";
import React from "react";

interface Props {
  currentUser: User;
}
export default function HeaderUser({ currentUser }: Props) {
  const { isMobile } = useBreakpoints();
  const { signOut } = useAuth();
  const navigate = useNavigate();

  const goToProfile = React.useCallback(async () => {
    await navigate({ to: "/profile" });
  }, [navigate]);

  return (
    <div className="row w-max justify-end gap-2 items-center">
      {!isMobile && (
        <p className="font-medium select-none">{currentUser.name}</p>
      )}
      <div className="group relative row w-8 h-8 shrink-0 grow-0 justify-center items-center cursor-pointer">
        <div
          className="w-7 h-7 shrink-0 grow-0 rounded-full border-2 border-secondary group-hover:w-10 group-hover:h-10"
          style={{ transition: "width 150ms ease, height 150ms ease" }}
        />
        <TTDropMenu
          className="w-max min-w-42"
          offset={0}
          options={[
            { type: "label", label: currentUser.name ?? "User" },
            { type: "separator" },
            {
              type: "button",
              label: "Profile",
              onClick: () => void goToProfile(),
            },
            {
              label: "Log Out",
              icon: MdLogout,
              onClick: () => void signOut(),
            },
          ]}
        >
          <TTAvatar
            user={currentUser}
            className="absolute top-0 left-0 w-8 h-8"
          />
        </TTDropMenu>
      </div>
    </div>
  );
}
