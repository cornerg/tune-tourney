import {
  createRootRouteWithContext,
  HeadContent,
  Outlet,
} from "@tanstack/react-router";
import appCss from "../styles/index.css?url";
import themeCss from "../styles/theme.css?url";
import layoutCss from "../styles/layout.css?url";
import typographyCss from "../styles/typography.css?url";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import Start from "../components/Start.tsx";
import { z } from "zod";

export const queryClient = new QueryClient();

type MyRouterContext = {
  queryClient: QueryClient;
};

const globalUrlParameters = z.object({
  join: z.guid().optional(),
  signin: z.boolean().optional(),
});

export const Route = createRootRouteWithContext<MyRouterContext>()({
  shellComponent: RootLayout,
  validateSearch: globalUrlParameters,
  head: () => ({
    meta: [
      {
        title: "Tune Tourney",
      },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      {
        rel: "stylesheet",
        href: themeCss,
      },
      {
        rel: "stylesheet",
        href: layoutCss,
      },
      {
        rel: "stylesheet",
        href: typographyCss,
      },
      {
        rel: "preconnect",
        href: "https://fonts.googleapis.com",
      },
      {
        rel: "preconnect",
        href: "https://fonts.gstatic.com",
        crossOrigin: "anonymous",
      },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Rubik:ital,wght@0,300..900;1,300..900&display=swap",
      },
    ],
  }),
});

function RootLayout() {
  return (
    <div className="w-screen min-h-screen h-max">
      <HeadContent />
      <QueryClientProvider client={queryClient}>
        <Start>
          <Outlet />
        </Start>
      </QueryClientProvider>
    </div>
  );
}
