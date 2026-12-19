import LoadScreen from "./LoadScreen.tsx";
import Header from "./core/header/Header.tsx";
import { cn } from "../utils/styleUtils.ts";
import { useBreakpoints } from "../hooks/useBreakpoints.ts";
import TTToaster from "./primitives/toast/TTToaster.tsx";
import React from "react";
import { useAuth } from "../hooks/useAuth.ts";
import { useCurrentUser } from "../api/queries/currentUser/currentUser.ts";

export default function Start({ children }: { children?: React.ReactNode }) {
  const { isMobile } = useBreakpoints();
  const { signIn } = useAuth();
  const { data: currentUser } = useCurrentUser();
  const handledUrl = React.useRef<string>("");

  // Watch for and handle returning from Discord sign-in
  React.useEffect(() => {
    if (location.href !== handledUrl.current) {
      handledUrl.current = location.href;
      if (location.search.includes("signin=true")) {
        void signIn();
      }
    }
  }, [signIn]);

  return (
    <>
      <LoadScreen />
      <TTToaster />
      <Header />

      <div
        key={currentUser?.id ?? "anonymous"}
        className={cn("w-screen max-w-270 mt-16 mx-auto h-max pt-4 pb-8", {
          "px-4": !isMobile,
          "px-2": isMobile,
        })}
        style={{ minHeight: "calc(100vh - 4rem)" }}
      >
        {children}
      </div>
    </>
  );
}
