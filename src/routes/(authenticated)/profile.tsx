import { createFileRoute } from "@tanstack/react-router";
import { useCurrentUser } from "../../api/queries/currentUser/currentUser.ts";
import { cn } from "../../utils/styleUtils.ts";
import TTButton from "../../components/primitives/TTButton.tsx";
import React from "react";
import { useBreakpoints } from "../../hooks/useBreakpoints.ts";
import { useLoadScreen } from "../../state/stores/loadScreenStore.ts";
import { useToast } from "../../state/stores/toastStore.ts";
import TTCard from "../../components/primitives/TTCard.tsx";
import TTInput from "../../components/primitives/TTInput.tsx";
import { FaEraser } from "react-icons/fa6";
import type { User } from "../../models/types/tables.ts";
import { useUploadFile } from "../../api/storage/uploadFile.ts";
import { useDeleteFile } from "../../api/storage/deleteFile.ts";
import { useUpdateUser } from "../../api/queries/user/updateUser.ts";
import { formatDate } from "../../utils/timeUtils.ts";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;

const imageTypeRegex = new RegExp(
  /(?<=[/.])(?:jpg|jpeg|png|apng|gif|webp|avif)$/,
  "g",
);
const initialsRegex = new RegExp(
  /(?<=^|[ _-])[A-Za-z0-9]|[A-Z](?=[a-z0-9_ -])/,
  "gm",
);

function ProfilePage() {
  const [name, setName] = React.useState<string>("");
  const [avatar, setAvatar] = React.useState<string>("");
  const [isSaving, setIsSaving] = React.useState(false);

  const syncedUserId = React.useRef<string | null>(null);
  const avatarInputRef = React.useRef<HTMLInputElement>(null);

  const { isMobile } = useBreakpoints();
  const { data: currentUser } = useCurrentUser();
  const { mutateAsync: updateUser } = useUpdateUser();
  const { mutateAsync: uploadFile } = useUploadFile();
  const { mutateAsync: deleteFile } = useDeleteFile();
  const { show: showLoad, changeText, hide: hideLoad } = useLoadScreen();
  const { showToast } = useToast();

  // When the current user ID changes, update local state
  React.useEffect(() => {
    if (currentUser?.id && syncedUserId.current !== currentUser.id) {
      syncedUserId.current = currentUser.id;
      setName(currentUser.name ?? "");
      setAvatar(currentUser.avatar ?? "");
    }
  }, [currentUser]);

  const initials = React.useMemo(() => {
    const firstLetters = name.match(initialsRegex);
    if (Array.isArray(firstLetters) && firstLetters.length > 0) {
      let letterList = firstLetters[0];
      if (firstLetters.length > 1) {
        letterList += [...firstLetters].pop();
      }
      if (letterList) {
        return letterList;
      }
    }
    return "";
  }, [name]);

  const canSave = React.useMemo(() => {
    return (
      !!currentUser?.id &&
      !isSaving &&
      (name !== currentUser.name || avatar !== currentUser.avatar)
    );
  }, [currentUser, isSaving, name, avatar]);

  const handleClickAvatarUploader = React.useCallback(
    () => avatarInputRef.current?.click(),
    [],
  );
  const handleLogo = React.useCallback(
    (event: React.ChangeEvent<HTMLInputElement, HTMLInputElement>) => {
      const file = event.target.files?.[0];
      if (file) {
        const validFiletype = file.type.match(imageTypeRegex)?.[0];
        if (validFiletype) {
          setAvatar(URL.createObjectURL(file));
        } else {
          showToast({
            title: "Invalid filetype",
            message: "The file type is not permitted for logos.",
            type: "error",
          });
        }
      }
    },
    [showToast],
  );
  const handleClearAvatar = React.useCallback(
    (event: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
      event.preventDefault();
      event.stopPropagation();
      setAvatar("");
    },
    [],
  );

  const handleSubmit = React.useCallback(async () => {
    if (!currentUser?.id) {
      return;
    }
    try {
      setIsSaving(true);
      const newData: Partial<User> = {};
      const hasLoadStarted = false;
      const changeLoad = async (text: string) => {
        if (!hasLoadStarted) {
          return showLoad(text);
        } else {
          changeText(text);
        }
      };

      if (avatar !== currentUser.avatar) {
        if (avatar) {
          await changeLoad("Uploading avatar");
          const newAvatarUrl = await uploadFile({
            url: avatar,
            tag: "avatar",
          });
          if (!newAvatarUrl) {
            throw new Error("Avatar not returned");
          }
          newData.avatar = newAvatarUrl;
          setAvatar(newAvatarUrl);
        }

        if (currentUser.avatar?.startsWith(supabaseUrl)) {
          await changeLoad("Removing old avatar");
          const deleted = await deleteFile({ urls: currentUser.avatar });
          if (!deleted) {
            throw new Error("Old avatar not deleted");
          }
        }
      }

      await changeLoad("Saving profile");
      if (name !== currentUser.name) {
        newData.name = name;
      }
      const response = await updateUser({ id: currentUser.id, newData });
      if (!response?.id) {
        throw new Error("User not returned");
      }
      showToast({
        type: "success",
        title: "Profile Saved",
        message: "Your profile information has been successfully updated.",
      });
    } catch (error) {
      console.error(error);
      showToast({
        type: "error",
        title: "Something went wrong",
        message: "Your profile could not be saved.",
      });
    } finally {
      setIsSaving(false);
      await hideLoad();
    }
  }, [
    avatar,
    changeText,
    currentUser,
    deleteFile,
    hideLoad,
    name,
    showLoad,
    showToast,
    updateUser,
    uploadFile,
  ]);

  return (
    <div className="column w-full gap-4">
      <div className="row w-full justify-between gap-4 items-end">
        <h1 className="w-max">Your Profile</h1>

        <TTButton
          className={cn({ "w-24": !isMobile })}
          disabled={!canSave}
          onClick={() => void handleSubmit()}
        >
          SAVE
        </TTButton>
      </div>

      <TTCard column className="pt-4">
        <div
          className={cn("column w-full gap-4 pb-4", { "pl-2 pr-3": !isMobile })}
        >
          <div className="row w-full gap-4 justify-between flex-wrap">
            <div className="row w-max items-end min-w-16">
              <TTButton
                height={60}
                className="px-0 py-0 bg-center bg-cover rounded-full w-15 h-15 shrink-0 grow-0 text-2xl"
                style={{
                  backgroundColor: avatar ? "white" : undefined,
                  backgroundImage: avatar ? `url(${avatar})` : undefined,
                }}
                onClick={handleClickAvatarUploader}
              >
                {avatar ? undefined : initials}
              </TTButton>
              <input
                ref={avatarInputRef}
                type="file"
                onChange={handleLogo}
                hidden
              />

              <div
                className={cn(
                  "row w-6 h-6 justify-center items-end shrink-0 text-gray-500",
                  {
                    "hover:text-primary cursor-pointer": !!avatar,
                    "opacity-50": !avatar,
                  },
                )}
                onClick={handleClearAvatar}
              >
                <FaEraser
                  size={22}
                  className="w-5.5 h-5.5 text-inherit"
                  style={{ transition: "color 150ms ease" }}
                />
              </div>
            </div>

            <div className="column w-full flex-1 min-w-56 gap-0">
              <label htmlFor="profile-username">Username</label>
              <TTInput
                id="profile-username"
                className="w-full max-w-72"
                placeholder="Username..."
                maxLength={32}
                value={name ?? ""}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className="column w-full flex-1 min-w-56 gap-0">
              <p className="text-sm text-primary font-semibold">Joined</p>
              <p className="text-lg leading-10">
                {formatDate(currentUser?.created_at ?? 0)}
              </p>
            </div>
          </div>
        </div>
      </TTCard>
    </div>
  );
}

export const Route = createFileRoute("/(authenticated)/profile")({
  component: ProfilePage,
});
