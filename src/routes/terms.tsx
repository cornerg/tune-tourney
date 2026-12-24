import { createFileRoute } from "@tanstack/react-router";
import ReactMarkdown from "react-markdown";
import { markdownContent } from "../assets/markdown/terms.tsx";
import "../styles/terms.css";

function TermsPage() {
  return (
    <article className="terms column w-full gap-2 prose">
      <ReactMarkdown>{markdownContent}</ReactMarkdown>
    </article>
  );
}

export const Route = createFileRoute("/terms")({
  component: TermsPage,
});
