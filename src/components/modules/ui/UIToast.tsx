import TTButton from "../../primitives/TTButton.tsx";
import { useToast } from "../../../state/stores/toastStore.ts";
import React from "react";
import type { ToastType } from "../../../models/types/ToastItem.ts";

export default function UIToast() {
  const { showToast } = useToast();

  const handleClick = React.useCallback(
    (type: ToastType) => {
      showToast({
        title: `TEST ${type}`,
        message: `This is a toast item with the type: ${type}`,
        type,
      });
    },
    [showToast],
  );

  return (
    <div className="column w-full gap-2">
      <h3 className="text-primary-600">Toasts</h3>

      <div className="row w-full justify-start gap-4 flex-wrap">
        <TTButton className="w-28" onClick={() => handleClick("default")}>
          DEFAULT
        </TTButton>

        <TTButton className="w-28" onClick={() => handleClick("success")}>
          SUCCESS
        </TTButton>

        <TTButton className="w-28" onClick={() => handleClick("warning")}>
          WARNING
        </TTButton>

        <TTButton className="w-28" onClick={() => handleClick("error")}>
          ERROR
        </TTButton>
      </div>
    </div>
  );
}
