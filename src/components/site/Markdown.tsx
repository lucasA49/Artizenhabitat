import Image from "next/image";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { slugify } from "@/lib/utils";

function text(children: React.ReactNode): string {
  if (typeof children === "string" || typeof children === "number") return String(children);
  if (Array.isArray(children)) return children.map(text).join("");
  return "";
}

/** Rendu markdown sûr (HTML brut désactivé) avec ancres sur les titres. */
export function Markdown({ content }: { content: string }) {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      components={{
        // Un seul H1 par page (le titre de l'article) : on décale les # en H2
        h1: ({ children }) => <h2 id={slugify(text(children))}>{children}</h2>,
        h2: ({ children }) => <h2 id={slugify(text(children))}>{children}</h2>,
        h3: ({ children }) => <h3 id={slugify(text(children))}>{children}</h3>,
        a: ({ href = "", children }) => {
          const external = /^https?:\/\//.test(href);
          return (
            <a href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
              {children}
            </a>
          );
        },
        img: ({ src, alt }) =>
          typeof src === "string" && src.startsWith("/uploads/") ? (
            <Image
              src={src}
              alt={alt ?? ""}
              width={1200}
              height={800}
              sizes="(min-width: 768px) 720px, 100vw"
              className="h-auto w-full"
            />
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={typeof src === "string" ? src : ""} alt={alt ?? ""} loading="lazy" />
          ),
      }}
    >
      {content}
    </ReactMarkdown>
  );
}
