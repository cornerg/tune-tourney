import TTButton from "../../primitives/TTButton.tsx";
import React from "react";
import { useLoadScreen } from "../../../state/stores/loadScreenStore.ts";

export default function UILoad() {
  const { show, changeText, hide } = useLoadScreen();

  const handleTestLoad = React.useCallback(async () => {
    await show("Initiating");
    await new Promise((res) => setTimeout(res, 3000));
    changeText("Loading");
    await new Promise((res) => setTimeout(res, 3000));
    changeText("Finishing up");
    await new Promise((res) => setTimeout(res, 3000));
    await hide();
  }, [changeText, hide, show]);

  return (
    <div className="row w-full justify-start gap-4 flex-wrap">
      <TTButton className="w-48" onClick={() => void handleTestLoad()}>
        TEST LOAD SCREEN
      </TTButton>
    </div>
  );
}
