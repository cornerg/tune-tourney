import { createFileRoute } from "@tanstack/react-router";
import UIBasic from "../components/modules/ui/UIBasic.tsx";
import UITypography from "../components/modules/ui/UITypography.tsx";
import { cn } from "../utils/styleUtils.ts";
import { useBreakpoints } from "../hooks/useBreakpoints.ts";
import UIToast from "../components/modules/ui/UIToast.tsx";
import UILoad from "../components/modules/ui/UILoad.tsx";

function PageUI() {
  const { isMobile } = useBreakpoints();

  return (
    <div className={cn("column w-full gap-8", { "p-2": !isMobile })}>
      <h3 className="text-primary">Interface Design</h3>

      <UIBasic />
      <UITypography />
      <UIToast />
      <UILoad />
    </div>
  );
}

export const Route = createFileRoute("/ui")({
  component: PageUI,
});
