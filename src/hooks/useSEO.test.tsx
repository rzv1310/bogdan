import { readFileSync } from "node:fs";
import { cleanup, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { useSEO } from "./useSEO";
import { beginHeadCollection, collectHead, DEFAULT_META_KEYWORDS, endHeadCollection } from "@/lib/ssr-head";

const tags = () => document.head.querySelectorAll<HTMLMetaElement>('meta[name="keywords"]');
function seed(value = "previous page keywords") {
  const tag = document.createElement("meta");
  tag.name = "keywords";
  tag.content = value;
  document.head.appendChild(tag);
}

afterEach(() => {
  cleanup();
  document.head.innerHTML = "";
});

describe("route-specific keywords removal", () => {
  it("removes all keywords tags and restores their exact prior values when leaving", () => {
    seed("one");
    seed("two");
    const { rerender } = renderHook(({ keywords }) => useSEO({ keywords }), {
      initialProps: { keywords: null as string | null | undefined },
    });
    expect(tags()).toHaveLength(0);
    rerender({ keywords: undefined });
    expect([...tags()].map((tag) => tag.content)).toEqual(["one", "two"]);
  });

  it("lets the destination's explicit keywords replace the restored value", () => {
    seed();
    const { rerender } = renderHook(({ keywords }) => useSEO({ keywords }), {
      initialProps: { keywords: null as string | null | undefined },
    });
    expect(tags()).toHaveLength(0);
    rerender({ keywords: "destination keywords" });
    expect([...tags()].map((tag) => tag.content)).toEqual(["destination keywords"]);
  });

  it("keeps keywords absent between excluded pages and restores the template after direct entry", () => {
    const { rerender } = renderHook(({ canonical, keywords }) => useSEO({ canonical, keywords }), {
      initialProps: { canonical: "/servicii/extradare", keywords: null as string | null | undefined },
    });
    expect(tags()).toHaveLength(0);
    rerender({ canonical: "/en/services/extradition", keywords: null });
    expect(tags()).toHaveLength(0);
    rerender({ canonical: "/en/services", keywords: undefined });
    expect([...tags()].map((tag) => tag.content)).toEqual([DEFAULT_META_KEYWORDS]);
  });

  it("preserves the old inherited behavior when keywords are undefined", () => {
    seed();
    renderHook(() => useSEO({ canonical: "/servicii", keywords: undefined }));
    expect([...tags()].map((tag) => tag.content)).toEqual(["previous page keywords"]);
  });

  it("uses the unchanged template value for restoring keywords after direct entry", () => {
    const template = readFileSync("index.html", "utf8");
    expect(template.match(/<meta name="keywords" content="([^"]+)"/)?.[1]).toBe(DEFAULT_META_KEYWORDS);
  });

  it("collects null for prerendering instead of losing the explicit removal", () => {
    beginHeadCollection("/servicii/extradare");
    collectHead({ keywords: null });
    collectHead({ keywords: "must not override explicit removal" });
    expect(endHeadCollection()?.keywords).toBeNull();
    beginHeadCollection("/contact");
    collectHead({ keywords: "contact keywords" });
    expect(endHeadCollection()?.keywords).toBe("contact keywords");
    beginHeadCollection("/en/services");
    collectHead({});
    expect(endHeadCollection()?.keywords).toBeUndefined();
  });
});