import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import { supabase } from "../../integrations/supabase/supabase.ts";

const MAX_ATTEMPTS = 3;

export const Route = createFileRoute("/(authenticated)")({
  beforeLoad: async () => {
    let userId: string | null | undefined;
    for (let i = 1; i <= MAX_ATTEMPTS; i++) {
      const { data } = await supabase.auth.getUser();
      if (data.user?.id) {
        userId = data.user.id;
        break;
      } else {
        console.warn(`authentication check failed attempt ${i}`);
        await new Promise((res) => setTimeout(res, 300));
      }
    }
    if (!userId) {
      console.error("User not authorized.");
      throw redirect({ to: "/" });
    }
  },
  component: RouteComponent,
});

function RouteComponent() {
  return <Outlet />;
}
