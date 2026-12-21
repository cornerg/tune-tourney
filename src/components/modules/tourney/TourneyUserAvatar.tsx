import type { TourneyUserWithUser } from "../../../models/types/tableJoins.ts";
import TTAvatar from "../../primitives/TTAvatar.tsx";
import type { TTDropMenuOption } from "../../primitives/dropMenu/TTDropMenu.tsx";
import TTDropMenu from "../../primitives/dropMenu/TTDropMenu.tsx";
import React from "react";
import { TbDoorExit, TbShieldDown, TbShieldUp } from "react-icons/tb";
import { useUpdateTourneyUser } from "../../../api/queries/tourneyUser/updateTourneyUser.ts";
import { useToast } from "../../../state/stores/toastStore.ts";
import { useDeleteTourneyUser } from "../../../api/queries/tourneyUser/deleteTourneyUser.ts";
import type { TourneyUser } from "../../../models/types/tables.ts";
import { useNavigate } from "@tanstack/react-router";

interface Props {
  tourneyUser: TourneyUserWithUser;
  isLastOrganizer: boolean;
  isSelf: boolean;
  isCurrentUserOrganizer: boolean;
}
export default function TourneyUserAvatar({
  tourneyUser,
  isLastOrganizer,
  isSelf,
  isCurrentUserOrganizer,
}: Props) {
  const { mutateAsync: updateTourneyUser } = useUpdateTourneyUser();
  const { mutateAsync: deleteTourneyUser } = useDeleteTourneyUser();
  const navigate = useNavigate();
  const { showToast } = useToast();
  const user = React.useMemo(() => tourneyUser.user_id, [tourneyUser]);
  const isOrganizer = React.useMemo(() => tourneyUser.is_owner, [tourneyUser]);

  const handleChangeRole = React.useCallback(async () => {
    try {
      const response = await updateTourneyUser({
        id: tourneyUser.id,
        newData: { is_owner: !isOrganizer },
      });
      if (!response?.id) {
        throw new Error("ID not returned");
      }
      showToast({
        type: "success",
        title: "Role updated",
        message: "The user's role has been successfully updated",
      });
    } catch (error) {
      console.log(error);
      showToast({
        type: "error",
        title: "Something went wrong",
        message: "Unable to change the user's role.",
      });
    }
  }, [isOrganizer, showToast, tourneyUser, updateTourneyUser]);

  const handleRemoveUser = React.useCallback(async () => {
    try {
      const response = await deleteTourneyUser(tourneyUser as TourneyUser);
      if (!response) {
        throw new Error("ID not returned");
      }
      showToast({
        type: "success",
        title: isSelf ? "Left tourney" : "User removed",
        message: isSelf
          ? "You have successfully left the tourney."
          : "The user has been successfully removed from the tourney.",
      });
      if (isSelf) {
        await navigate({ to: "/" });
      }
    } catch (error) {
      console.log(error);
      showToast({
        type: "error",
        title: "Something went wrong",
        message: "Unable to change the user's role.",
      });
    }
  }, [deleteTourneyUser, isSelf, navigate, showToast, tourneyUser]);

  const options = React.useMemo(() => {
    let list: TTDropMenuOption[] = [
      { type: "label", label: user?.name ?? "User" },
    ];
    if (isCurrentUserOrganizer) {
      list = list.concat([
        { type: "separator" },
        {
          type: "button",
          label: isOrganizer ? "Demote" : "Promote",
          icon: isOrganizer ? TbShieldDown : TbShieldUp,
          onClick: () => void handleChangeRole(),
          disabled: isLastOrganizer,
        },
        {
          label: isSelf ? "Leave" : "Remove",
          icon: TbDoorExit,
          onClick: () => void handleRemoveUser(),
          disabled: isLastOrganizer,
        },
      ]);
    }
    return list;
  }, [
    handleChangeRole,
    handleRemoveUser,
    isCurrentUserOrganizer,
    isLastOrganizer,
    isOrganizer,
    isSelf,
    user,
  ]);

  return (
    <div className="row w-8 h-8 justify-center items-center shrink-0 grow-0 cursor-pointer">
      <TTDropMenu className="min-w-max" offset={0} options={options}>
        <TTAvatar key={tourneyUser.id} user={user} />
      </TTDropMenu>
    </div>
  );
}
