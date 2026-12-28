import type { ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";

type Mark = { type: string; attrs?: { href?: string; target?: string | null } };
type Node = {
  type: string;
  text?: string;
  attrs?: Record<string, any>;
  marks?: Mark[];
  content?: Node[];
};

const SAFE_HREF_RE = /^(\/|https?:\/\/|mailto:|tel:)/i;

function renderInline(nodes: Node[] = [], keyPrefix = "n"): ReactNode[] {
  return nodes.map((node, i) => {
    const key = `${keyPrefix}-${i}`;
    if (node.type === "text") {
      let el: ReactNode = node.text || "";
      for (const mark of node.marks || []) {
        if (mark.type === "bold") el = <strong key={key}>{el}</strong>;
        else if (mark.type === "italic") el = <em key={key}>{el}</em>;
        else if (mark.type === "strike") el = <s key={key}>{el}</s>;
        else if (mark.type === "code") {
          el = (
            <code
              key={key}
              className="rounded bg-neutral-100 px-1 py-0.5 text-sm"
            >
              {el}
            </code>
          );
        } else if (mark.type === "link" && mark.attrs?.href) {
          const href = mark.attrs.href.trim();
          if (SAFE_HREF_RE.test(href) && !/^(javascript|data|vbscript):/i.test(href)) {
            if (href.startsWith("/")) {
              el = (
                <Link key={key} href={href} className="underline">
                  {el}
                </Link>
              );
            } else {
              el = (
                <a
                  key={key}
                  href={href}
                  target={mark.attrs.target === "_blank" ? "_blank" : undefined}
                  rel={mark.attrs.target === "_blank" ? "noopener noreferrer" : undefined}
                  className="underline"
                >
                  {el}
                </a>
              );
            }
          }
        }
      }
      return <span key={key}>{el}</span>;
    }
    return null;
  });
}

function renderBlock(node: Node, index: number): ReactNode {
  const key = `b-${index}`;
  switch (node.type) {
    case "heading": {
      const level = node.attrs?.level;
      const children = renderInline(node.content, key);
      if (level === 1) return <h1 key={key} className="text-display">{children}</h1>;
      if (level === 3) return <h3 key={key} className="text-xl font-semibold">{children}</h3>;
      if (level === 4) return <h4 key={key} className="text-lg font-semibold">{children}</h4>;
      return <h2 key={key} className="text-2xl font-semibold">{children}</h2>;
    }
    case "paragraph":
      return (
        <p key={key} className="leading-relaxed text-neutral-700">
          {renderInline(node.content, key)}
        </p>
      );
    case "blockquote":
      return (
        <blockquote
          key={key}
          className="border-l-2 border-neutral-300 pl-4 italic text-neutral-600"
        >
          {(node.content || []).map((child, i) => renderBlock(child, i))}
        </blockquote>
      );
    case "bulletList":
      return (
        <ul key={key} className="list-disc pl-6 space-y-1.5 text-neutral-700">
          {(node.content || []).map((li, i) => (
            <li key={`${key}-${i}`}>
              {(li.content || []).map((child, j) => renderBlock(child, j))}
            </li>
          ))}
        </ul>
      );
    case "orderedList":
      return (
        <ol key={key} className="list-decimal pl-6 space-y-1.5 text-neutral-700">
          {(node.content || []).map((li, i) => (
            <li key={`${key}-${i}`}>
              {(li.content || []).map((child, j) => renderBlock(child, j))}
            </li>
          ))}
        </ol>
      );
    case "horizontalRule":
      return <hr key={key} className="border-neutral-200" />;
    case "image": {
      const src = node.attrs?.src?.trim() || "";
      if (!SAFE_HREF_RE.test(src) || /^(javascript|data|vbscript):/i.test(src)) {
        return null;
      }
      return (
        <div key={key} className="relative overflow-hidden rounded-lg">
          <Image
            src={src}
            alt={node.attrs?.alt || ""}
            width={1200}
            height={675}
            className="h-auto w-full object-cover"
          />
        </div>
      );
    }
    default:
      return null;
  }
}

export function StorefrontPageContent({
  title,
  doc,
}: {
  title?: string;
  doc?: { type?: string; content?: Node[] };
}) {
  const blocks = Array.isArray(doc?.content) ? doc.content : [];
  const hasExplicitH1 = blocks.some(
    (b) => b.type === "heading" && b.attrs?.level === 1,
  );

  return (
    <article className="mx-auto w-full max-w-3xl px-4 py-12 sm:px-6 space-y-6">
      {title && !hasExplicitH1 && (
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          {title}
        </h1>
      )}
      {blocks.map((node, idx) => renderBlock(node, idx))}
    </article>
  );
}
