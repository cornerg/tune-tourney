import { useBreakpoints } from "../../hooks/useBreakpoints.ts";
import { cn } from "../../utils/styleUtils.ts";
import { Link } from "@tanstack/react-router";

const year = new Date().getFullYear();

export default function Footer() {
  const { isMobile } = useBreakpoints();

  return (
    <div
      className={cn(
        "row w-full h-9 min-h-9 pt-1 justify-between items-center bg-white z-20",
        {
          "px-4": isMobile,
          "px-[4vw]": !isMobile,
        },
      )}
    >
      <div className="row w-max items-center gap-2">
        <p className="text-sm text-gray-400">Jess I Guess</p>
        <div className="w-px h-4 bg-gray-400" />
        <p className="text-sm text-gray-400">{year}</p>
      </div>

      <div className="row w-max items-center gap-2">
        <Link
          to="/terms"
          className="text-sm text-gray-400 hover:text-secondary hover:underline"
        >
          Terms
        </Link>
        <div className="w-px h-4 bg-gray-400" />
        <Link
          to="/privacy"
          className="text-sm text-gray-400 hover:text-secondary hover:underline"
        >
          Privacy
        </Link>
      </div>
    </div>
  );
}
