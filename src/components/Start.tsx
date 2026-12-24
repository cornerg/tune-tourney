import LoadScreen from "./LoadScreen.tsx";
import Header from "./core/header/Header.tsx";
import { cn } from "../utils/styleUtils.ts";
import { useBreakpoints } from "../hooks/useBreakpoints.ts";
import TTToaster from "./primitives/toast/TTToaster.tsx";
import React from "react";
import { useAuth } from "../hooks/useAuth.ts";
import { useCurrentUser } from "../api/queries/currentUser/currentUser.ts";
import { useLocation } from "@tanstack/react-router";
import { useJoinTourney } from "../hooks/useJoinTourney.ts";
import Footer from "./core/Footer.tsx";

export default function Start({ children }: { children?: React.ReactNode }) {
  const { isMobile } = useBreakpoints();
  const { signIn } = useAuth();
  const { joinTourney } = useJoinTourney();
  const { data: currentUser, isFetching: isUserLoading } = useCurrentUser();

  const location = useLocation();
  const handledUrlSignIn = React.useRef<string>("");
  const handledUrlJoin = React.useRef<string>("");

  // Watch for and handle returning from Discord sign-in
  React.useEffect(() => {
    if (location.href !== handledUrlSignIn.current) {
      handledUrlSignIn.current = location.href;
      if (location.search.signin === true) {
        void signIn();
      }
    }
  }, [location, signIn]);

  // When sign-in has been dealt with and "join" exists, handle joining the tourney
  React.useEffect(() => {
    if (location.href !== handledUrlJoin.current && !isUserLoading) {
      handledUrlSignIn.current = location.href;
      if (
        location.search?.signin !== true &&
        location.search.join?.length &&
        currentUser?.id
      ) {
        void joinTourney(location.search.join, currentUser.id);
      }
    }
  }, [currentUser, joinTourney, isUserLoading, location]);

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
        style={{ minHeight: "calc(100vh - 6.25rem)" }}
      >
        {children}
      </div>

      <Footer />
    </>
  );
}
