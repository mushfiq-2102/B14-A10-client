import Markdown, { type Components } from "react-markdown"
import remarkGfm from "remark-gfm"

const components: Components = {
  h1: ({ children }) => (
    <h1 className="font-heading text-lg font-semibold">{children}</h1>
  ),
  h2: ({ children }) => (
    <h2 className="font-heading text-base font-semibold">{children}</h2>
  ),
  h3: ({ children }) => (
    <h3 className="font-heading text-sm font-semibold">{children}</h3>
  ),
  ul: ({ children }) => <ul className="list-disc space-y-1 pl-5">{children}</ul>,
  ol: ({ children }) => (
    <ol className="list-decimal space-y-1 pl-5">{children}</ol>
  ),
  a: ({ children, href }) => (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="text-crimson underline underline-offset-2"
    >
      {children}
    </a>
  ),
}

export function ChatMarkdown({ content }: { content: string }) {
  return (
    <div className="space-y-2.5 [&_li>p]:m-0">
      <Markdown remarkPlugins={[remarkGfm]} components={components}>
        {content}
      </Markdown>
    </div>
  )
}
