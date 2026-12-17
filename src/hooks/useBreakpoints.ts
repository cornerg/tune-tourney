import React from "react";

const BREAKPOINT_MOBILE = 576;
const BREAKPOINT_DESKTOP = 1024;

const DEFAULT_SIZE = 1920;

export function useBreakpoints() {
  const [width, setWidth] = React.useState<number>(DEFAULT_SIZE);
  const hasSetListener = React.useRef<boolean>(false);

  React.useEffect(() => {
    if (!hasSetListener.current) {
      hasSetListener.current = true;
      if (typeof window !== "undefined") {
        window.addEventListener("resize", () => {
          setWidth(window.outerWidth);
        });
        setWidth(window.outerWidth);
      }
    }
    return () => {
      window.removeEventListener("resize", () => {
        setWidth(window.outerWidth);
      });
      hasSetListener.current = false;
    };
  }, []);

  const breakpoints = React.useMemo(() => {
    const isMobile = width < BREAKPOINT_MOBILE;
    const isTablet = width >= BREAKPOINT_MOBILE && width < BREAKPOINT_DESKTOP;
    const isDesktop = width >= BREAKPOINT_DESKTOP;
    return { isMobile, isTablet, isDesktop };
  }, [width]);

  return { ...breakpoints };
}
