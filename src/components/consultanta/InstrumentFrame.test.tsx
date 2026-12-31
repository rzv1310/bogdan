import { act, fireEvent, render } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import audiere from "@/instrumente/consultanta/audiere.html?raw";
import consultare from "@/instrumente/consultanta/consultare.html?raw";
import opinie from "@/instrumente/consultanta/opinie.html?raw";
import InstrumentFrame, { frameDocument } from "./InstrumentFrame";

describe("InstrumentFrame", () => {
  it.each([opinie, audiere, consultare])("păstrează textul și logica furnizate și politica de izolare", (html) => {
    const built = frameDocument(html);
    const [script] = html.match(/<script>[\s\S]*?(?=<\/script>)/)!;
    expect(built).toContain(script);
    expect(built).toContain("instrument-height");
    expect(built).toContain("default-src 'none'");
    expect(built).toContain("connect-src 'none'");
    expect(built).not.toMatch(/localStorage|sessionStorage|fetch\(|XMLHttpRequest|sendBeacon/);
  });

  it("acceptă numai o înălțime numerică, în limite, trimisă de propriul cadru", () => {
    const remove = vi.spyOn(window, "removeEventListener");
    const { container, rerender, unmount } = render(<InstrumentFrame html={opinie} title="Test" />);
    const frame = container.querySelector("iframe")!;
    expect(frame.getAttribute("sandbox")).toBe("allow-forms allow-scripts allow-downloads allow-modals");
    const send = (data: unknown, source: Window | null = frame.contentWindow) =>
      act(() => void fireEvent(window, new MessageEvent("message", { data, source })));
    send({ type: "instrument-height", value: 900 }, window);
    send({ type: "altceva", value: 900 });
    send({ type: "instrument-height", value: "900" });
    expect(frame.style.height).toBe("640px");
    send({ type: "instrument-height", value: 900 });
    expect(frame.style.height).toBe("900px");
    send({ type: "instrument-height", value: 1e9 });
    expect(frame.style.height).toBe("8000px");
    rerender(<InstrumentFrame html={opinie} title="Test" />);
    expect(container.querySelector("iframe")).toBe(frame);
    unmount();
    expect(remove).toHaveBeenCalledWith("message", expect.any(Function));
  });
});
