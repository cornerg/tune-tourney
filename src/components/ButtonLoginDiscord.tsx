import React from "react";
import discord from "../assets/DiscordWhite.png";
import { supabase } from "../integrations/supabase/supabase.ts";
import { useBreakpoints } from "../hooks/useBreakpoints.ts";

export default function ButtonLoginDiscord() {
  const { isMobile } = useBreakpoints();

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
      className="row justify-between items-center gap-2 w-max h-max px-3 py-1 rounded-full cursor-pointer bg-[#5865F2] hover:bg-[#31358E] transition-colors"
      onClick={() => void handleLogin()}
    >
      <p className="text-white font-bold text-sm">
        Log in{isMobile ? "" : " with Discord"}
      </p>
      <img src={discord} alt="Discord logo" className="w-5 h-5" />
    </div>
  );
}
