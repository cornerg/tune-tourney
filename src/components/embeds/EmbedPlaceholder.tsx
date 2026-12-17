import { IoMusicalNotes } from "react-icons/io5";

interface Props {
  width?: number | string;
  height?: number | string;
}
export default function EmbedPlaceholder({ width = 288, height = 162 }: Props) {
  return (
    <div
      className="row justify-center items-center rounded-xl"
      style={{
        background: "linear-gradient(45deg, #1C75BC, #33C8B4)",
        width,
        height,
      }}
    >
      <IoMusicalNotes size={64} color="white" />
    </div>
  );
}
