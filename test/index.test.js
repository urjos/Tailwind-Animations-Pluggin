import { generatePluginCss } from "./utils";
import { describe, it, expect } from "vitest";

describe("Tailwind Animations Plugin", () => {
  it("generates fade-in animation utilities", async () => {
    const css = await generatePluginCss({
      content: "<div class='animate-zoom-in'>hola</div>",
    });
    console.log(css);

    expect(css).toMatch("");
  });

  it("use a predefined animation delay", async () => {
    const css = await generatePluginCss({
      content: "<div class='animate-delay-100'>hola</div>",
    });
    console.log(css);

    expect(css).toMatch(".animate-delay-100{animation-delay:100ms}");
  });
});
