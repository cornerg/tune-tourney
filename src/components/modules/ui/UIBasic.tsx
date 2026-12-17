import React from "react";
import TTSelect, { type TTSelectItem } from "../../primitives/TTSelect.tsx";
import TTButton from "../../primitives/TTButton.tsx";
import TTInput from "../../primitives/TTInput.tsx";

const selectItems: TTSelectItem[] = [
  { value: "option-1", label: "Option 1" },
  { value: "option-2", label: "Option 2" },
  { value: "option-3", label: "Option 3" },
];

export default function UIBasic() {
  const [selectValue, setSelectValue] = React.useState<string>("option-1");

  return (
    <div className="row w-full justify-start gap-4 flex-wrap">
      <TTInput className="w-48" placeholder="Name..." />
      <TTSelect
        className="w-48"
        items={selectItems}
        value={selectValue}
        onChange={(val) => setSelectValue(val)}
      />
      <TTButton className="w-28">ENTER</TTButton>
      <TTButton buttonType="secondary" className="w-28">
        CANCEL
      </TTButton>
      <TTButton buttonType="red" className="w-28">
        DELETE
      </TTButton>
      <TTButton className="w-28" disabled={true}>
        ENTER
      </TTButton>
    </div>
  );
}
