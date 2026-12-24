import { createFileRoute } from "@tanstack/react-router";
import ReactMarkdown from "react-markdown";
import { markdownContent } from "../assets/markdown/privacy.tsx";
import "../styles/terms.css";

function PrivacyPage() {
  return (
    <article className="terms column w-full gap-2 prose">
      <ReactMarkdown>{markdownContent}</ReactMarkdown>
    </article>
  );
}

export const Route = createFileRoute("/privacy")({
  component: PrivacyPage,
});
