import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
export function Markdown({
  children,
  testId,
}: {
  children: string;
  testId?: string;
}) {
  return (
    <div className="prose" data-testid={testId}>
      <ReactMarkdown remarkPlugins={[remarkGfm]}>{children}</ReactMarkdown>
    </div>
  );
}
