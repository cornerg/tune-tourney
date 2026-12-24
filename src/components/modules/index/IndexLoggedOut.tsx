import { useBreakpoints } from "../../../hooks/useBreakpoints.ts";
import { cn } from "../../../utils/styleUtils.ts";
import React from "react";
import { supabase } from "../../../integrations/supabase/supabase.ts";
import TTButton from "../../primitives/TTButton.tsx";

export default function IndexLoggedOut() {
  const { isTablet, isDesktop } = useBreakpoints();

  const handleLogin = React.useCallback(async () => {
    const currentUrl = window.location.href;
    const destination =
      currentUrl + (currentUrl.includes("?") ? "&" : "?") + "signin=true";
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "discord",
      options: { redirectTo: destination },
    });
    if (error) console.error("Error signing in: ", error);
  }, []);

  return (
    <div
      className={cn("column w-full justify-center gap-8", {
        "gap-16": isDesktop,
        "gap-12": isTablet,
      })}
      style={{ minHeight: "calc(100vh - 10.25rem)" }}
    >
      <h1
        className={cn("text-center", {
          "text-7xl leading-normal": isDesktop,
          "text-5xl leading-normal": isTablet,
        })}
      >
        Compete with
        <br />
        your{" "}
        <strong className="font-bold bg-secondary text-white px-2 rounded-lg">
          beat.
        </strong>
      </h1>

      <p
        className={cn("w-full text-center", {
          "text-2xl leading-normal": isDesktop,
          "text-xl leading-normal": isTablet,
        })}
      >
        Join tourneys and show your friends and enemies that you have the best
        musical taste!
      </p>

      <div className="column items-center gap-4">
        <TTButton
          onClick={() => void handleLogin()}
          height={isDesktop ? 52 : isTablet ? 42 : undefined}
          className={cn("h-max", {
            "text-2xl px-4 py-2": isDesktop,
            "text-xl": isTablet,
          })}
        >
          SIGN UP WITH DISCORD
        </TTButton>

        <TTButton
          buttonType="secondary"
          onClick={() => void handleLogin()}
          height={isDesktop ? 52 : isTablet ? 42 : undefined}
          className={cn("h-max", {
            "text-2xl px-4 py-2": isDesktop,
            "text-xl": isTablet,
          })}
        >
          LOG IN WITH DISCORD
        </TTButton>
      </div>
    </div>
  );
}
