import { MarkdownAsync } from "react-markdown";
import rehypePrettyCode from "rehype-pretty-code";
import remarkGfm from "remark-gfm";
import { markdownComponents } from "@/lib/markdown/markdown-components";

/**
 * Renders Markdown on the server with GitHub-flavoured Markdown and Shiki
 * syntax highlighting (light and dark themes switch with the site theme).
 */
export function renderMarkdown(source: string) {
  return MarkdownAsync({
    remarkPlugins: [remarkGfm],
    rehypePlugins: [
      [
        rehypePrettyCode,
        {
          theme: { light: "github-light", dark: "github-dark-dimmed" },
          keepBackground: false,
          defaultLang: "plaintext",
        },
      ],
    ],
    components: markdownComponents,
    children: source,
  });
}
