import { createRootRoute, HeadContent, Outlet } from '@tanstack/react-router'
import Header from "../components/Header.tsx";
import appCss from "../styles/index.css?url";
import themeCss from "../styles/theme.css?url";
import layoutCss from "../styles/layout.css?url";
import typographyCss from "../styles/typography.css?url";
import {useBreakpoints} from "../hooks/useBreakpoints.ts";
import {cn} from "../utils/styleUtils.ts";

function RootLayout(){
  const { isMobile } = useBreakpoints();

  return (
    <div className="w-screen min-h-screen h-max">
      <HeadContent />
      <Header />
      <div
        className={cn(
          "w-screen max-w-270 mt-16 mx-auto h-max pt-4 pb-8",
          {
            "px-4": !isMobile,
            "px-2": isMobile,
          },
        )}
        style={{ minHeight: "calc(100vh - 4rem)" }}
      >
        <Outlet />
      </div>
    </div>
  )
}

export const Route = createRootRoute({
  component: RootLayout,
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
        href: "https://fonts.googleapis.com"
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
    ]
  }),
});
