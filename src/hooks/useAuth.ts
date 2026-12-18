import * as React from "react";
import { useNavigate } from "@tanstack/react-router";
import { useInsertUser } from "../api/queries/user/insertUser.ts";
import { supabase } from "../integrations/supabase/supabase.ts";
import { useLoadScreen } from "../state/stores/loadScreenStore.ts";
import { useQueryClient } from "@tanstack/react-query";
import { useToast } from "../state/stores/toastStore.ts";

export function useAuth() {
  const { show, hide } = useLoadScreen();
  const navigate = useNavigate({ from: "/" });
  const { mutateAsync: insertUser } = useInsertUser();
  const queryClient = useQueryClient();
  const { showToast } = useToast();

  const isRunning = React.useRef<boolean>(false);

  const handleSignIn = React.useCallback(async () => {
    if (isRunning.current) return;
    isRunning.current = true;
    try {
      const { data } = await supabase.auth.getUser();
      if (!data.user) {
        throw new Error("User was not logged in");
      }
      const { data: currentUserData, error } = await supabase
        .from("Users")
        .select("*")
        .eq("id", data.user.id);
      if (error) {
        throw new Error(error.message);
      }
      if (!currentUserData?.length) {
        await show("Signing up");
        const id = data.user.id;
        let name = "";
        let avatar = "";
        if (data.user.app_metadata.provider === "discord") {
          const userdata = data.user.user_metadata;
          // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
          name =
            userdata?.global_name ??
            (userdata?.custom_claims as { global_name?: string | undefined })
              ?.global_name ??
            userdata?.full_name ??
            userdata?.name ??
            "";
          // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
          avatar = userdata.avatar_url ?? userdata.picture ?? "";
        }
        const newUser = await insertUser({ id, name, avatar });
        if (!newUser) {
          throw new Error("No user returned from insert");
        }
      }
    } catch (error) {
      showToast({
        title: "Sign in canceled",
        message: `Authentication failed: ${(error as Error).message}`,
        type: "error",
      });
    } finally {
      void hide();
      isRunning.current = false;
      await navigate({
        search: (prev) => {
          // eslint-disable-next-line @typescript-eslint/no-unused-vars
          const { signin, ...rest } = prev;
          return rest;
        },
      });
    }
  }, [show, insertUser, showToast, navigate, hide]);

  const handleSignout = React.useCallback(async () => {
    await show("Logging you out");
    let isSuccessful = false;
    try {
      const { data: sessionData } = await supabase.auth.getSession();
      if (!sessionData) return;
      const { error } = await supabase.auth.signOut();
      if (error) {
        console.error("Error logging out: ", error);
      } else {
        isSuccessful = true;
      }
    } finally {
      void hide();
      if (isSuccessful) {
        const queryKey = ["currentUser"];
        await queryClient.setQueryData(queryKey, () => null);
        await queryClient.invalidateQueries({ queryKey });
        await navigate({ to: "/" });
      }
    }
  }, [show, hide, queryClient, navigate]);

  return { signIn: handleSignIn, signOut: handleSignout };
}
