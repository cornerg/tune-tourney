import * as React from "react";
import { useNavigate } from "@tanstack/react-router";
import { useInsertUser } from "../api/queries/user/insertUser.ts";
import { supabase } from "../integrations/supabase/supabase.ts";
import { useLoadScreen } from "../state/stores/loadScreenStore.ts";
import { useQueryClient } from "@tanstack/react-query";
import { useToast } from "../state/stores/toastStore.ts";
import type { AuthUser } from "@supabase/supabase-js";
import type { DiscordUserData } from "../models/types/auth.ts";

export function useAuth() {
  const { show, hide } = useLoadScreen();
  const navigate = useNavigate({ from: "/" });
  const { mutateAsync: insertUser } = useInsertUser();
  const queryClient = useQueryClient();
  const { showToast } = useToast();

  const isRunning = React.useRef<boolean>(false);

  const handleSignUp = React.useCallback(
    async (authUser: AuthUser) => {
      await show("Signing up");
      const id = authUser.id;
      let name = "";
      let avatar = "";
      if (authUser.app_metadata.provider === "discord") {
        const userdata = authUser.user_metadata as DiscordUserData;
        name =
          userdata?.global_name ??
          userdata?.custom_claims?.global_name ??
          userdata?.full_name ??
          userdata?.name ??
          "";
        avatar = userdata.avatar_url ?? userdata.picture ?? "";
      }
      return insertUser({ id, name, avatar });
    },
    [insertUser, show],
  );

  const handleSignIn = React.useCallback(async () => {
    if (isRunning.current) return;
    isRunning.current = true;
    try {
      // Process begins after returning from external authorization, the session should already be created
      const { data } = await supabase.auth.getUser();
      if (!data.user) {
        throw new Error("User was not logged in");
      }
      // Check if a user on the public Users table has been created for this user yet
      const { data: currentUserData, error } = await supabase
        .from("Users")
        .select("*")
        .eq("id", data.user.id);
      if (error) {
        throw new Error(error.message);
      }
      // If the query succeeded but no user was found, create a new public user
      if (!currentUserData?.length) {
        const newUser = await handleSignUp(data.user);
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
      const queryKey = ["currentUser"];
      await queryClient.invalidateQueries({ queryKey });
      await queryClient.refetchQueries({ queryKey, exact: true });
      await navigate({
        search: (prev) => {
          // eslint-disable-next-line @typescript-eslint/no-unused-vars
          const { signin, ...rest } = prev;
          return rest;
        },
      });
    }
  }, [handleSignUp, showToast, hide, queryClient, navigate]);

  const handleSignout = React.useCallback(async () => {
    let isSuccessful = false;
    try {
      await show("Logging you out");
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
