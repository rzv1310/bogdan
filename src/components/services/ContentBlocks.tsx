import { Fragment, type ReactNode } from "react";
import { Link } from "react-router-dom";

export type InlineSegment = {
  text: string;
  bold?: boolean;
  to?: string;
  href?: string;
  /** Accessible name of a download link whose text alone does not say what it downloads. */
  label?: string;
  /** Language of a term quoted in another language; shown in italics. */
  lang?: string;
};

export type ContentBlock =
  | { type: "p"; content: InlineSegment[] }
  | { type: "ul" | "ol"; items: InlineSegment[][] }
  | { type: "table"; head: InlineSegment[][]; rows: InlineSegment[][][] }
  /** An interactive block mounted at this place, looked up by name in `widgets`. */
  | { type: "widget"; name: string }
  | { type: "quote"; content: InlineSegment[]; /** Language of the quoted text when it differs from the page. */ lang?: string };

const LINK_CLASS = "text-primary underline hover:text-primary/80";

/** Inline text with bold parts, internal links and external links opened on the source site. */
export function Inline({ segments }: { segments: InlineSegment[] }) {
  return (
    <>
      {segments.map((segment, index) => {
        const text = segment.bold ? <strong>{segment.text}</strong> : segment.text;
        if (segment.to?.startsWith("/documente/")) {
          return (
            <a key={index} href={segment.to} aria-label={segment.label} download={segment.to.split("/").pop()} className={`${LINK_CLASS} inline-block py-1`}>
              {text}
            </a>
          );
        }
        if (segment.to) {
          return (
            <Link key={index} to={segment.to} className={LINK_CLASS}>
              {text}
            </Link>
          );
        }
        if (segment.href) {
          return (
            <a key={index} href={segment.href} target="_blank" rel="noopener noreferrer" className={LINK_CLASS}>
              {text}
            </a>
          );
        }
        if (segment.lang) {
          return (
            <em key={index} lang={segment.lang}>
              {text}
            </em>
          );
        }
        return <span key={index}>{text}</span>;
      })}
    </>
  );
}

/** Ordered content blocks (paragraphs, lists, quotes) in the service page style. */
export default function ContentBlocks({ blocks, widgets }: { blocks?: ContentBlock[]; widgets?: Record<string, ReactNode> }) {
  if (!blocks || blocks.length === 0) return null;
  return (
    <>
      {blocks.map((block, index) => {
        if (block.type === "widget") {
          if (!widgets?.[block.name]) throw new Error(`Missing content block: ${block.name}`);
          return <Fragment key={index}>{widgets[block.name]}</Fragment>;
        }
        if (block.type === "p") {
          return (
            <p key={index}>
              <Inline segments={block.content} />
            </p>
          );
        }
        if (block.type === "quote") {
          return (
            <blockquote key={index} lang={block.lang} className="rounded-lg border border-accent bg-[#faf0e6] px-5 py-4 text-foreground">
              <Inline segments={block.content} />
            </blockquote>
          );
        }
        if (block.type === "table") {
          return (
            // The table scrolls inside its own box on narrow screens, also with the keyboard.
            <div key={index} role="region" aria-label={block.head.map((cell) => cell.map((segment) => segment.text).join("")).join(", ")} tabIndex={0} className="overflow-x-auto rounded-lg border border-border">
              <table className="w-full min-w-[560px] border-collapse text-left text-sm">
                <thead className="bg-[#faf0e6]">
                  <tr>
                    {block.head.map((cell, cellIndex) => (
                      <th key={cellIndex} scope="col" className="p-3 font-semibold align-top">
                        <Inline segments={cell} />
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {block.rows.map((row, rowIndex) => (
                    <tr key={rowIndex} className="border-t border-border">
                      {row.map((cell, cellIndex) =>
                        cellIndex === 0 ? (
                          <th key={cellIndex} scope="row" className="p-3 font-medium align-top">
                            <Inline segments={cell} />
                          </th>
                        ) : (
                          <td key={cellIndex} className="p-3 align-top">
                            <Inline segments={cell} />
                          </td>
                        ),
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        }
        const List = block.type;
        return (
          <List key={index} className={`${block.type === "ol" ? "list-decimal" : "list-disc"} pl-6 space-y-2`}>
            {block.items.map((item, itemIndex) => (
              <li key={itemIndex}>
                <Inline segments={item} />
              </li>
            ))}
          </List>
        );
      })}
    </>
  );
}
