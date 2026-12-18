import ButtonLoginDiscord from "./ButtonLoginDiscord.tsx";
import { useCurrentUser } from "../api/queries/currentUser/currentUser.ts";
import { useBreakpoints } from "../hooks/useBreakpoints.ts";
import TTAvatar from "./primitives/TTAvatar.tsx";
import logo from "../assets/logo1.png";
import { cn } from "../utils/styleUtils.ts";

export default function Header() {
  const { isMobile } = useBreakpoints();
  const { data: currentUser, isFetching: isFetchingUser } = useCurrentUser();

  return (
    <header
      className={cn(
        "fixed row top-0 left-0 w-screen h-16 justify-between items-center gap-4 py-2 bg-white border-b-2 border-b-gray-500 z-50",
        {
          "px-4": isMobile,
          "px-[4vw]": !isMobile,
        },
      )}
      style={{ boxShadow: "0 4px rgba(0, 0, 0, 0.3)" }}
    >
      <div className="row w-max items-center gap-2">
        <img src={logo} alt="Tune Tourney logo" className="w-10 h-10" />
        {!isMobile && (
          <h2 className="text-primary-800 text-[20px] leading-none">
            Tune
            <br />
            Tourney
          </h2>
        )}
      </div>

      <div className="row w-full flex-1 justify-end items-center gap-2">
        {!currentUser && !isFetchingUser && <ButtonLoginDiscord />}

        {!!currentUser?.id && (
          <div className="group row w-max justify-end gap-2 items-center cursor-pointer">
            {!isMobile && (
              <p className="font-medium select-none">{currentUser.name}</p>
            )}
            <div className="relative row w-8 h-8 shrink-0 grow-0 justify-center items-center">
              <div
                className="w-7 h-7 shrink-0 grow-0 rounded-full border-2 border-secondary group-hover:w-10 group-hover:h-10"
                style={{ transition: "width 150ms ease, height 150ms ease" }}
              />
              <TTAvatar
                user={currentUser}
                className="absolute top-0 left-0 w-8 h-8"
              />
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
