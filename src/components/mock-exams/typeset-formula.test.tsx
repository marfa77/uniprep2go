import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { TypesetFormula } from "./typeset-formula";

const futureValue = "$$FV = PV\\left(1 + \\frac{r_s}{m}\\right)^{mN}$$";

describe("carousel formula", () => {
  it("draws the future-value formula instead of the latex source", () => {
    const html = renderToStaticMarkup(<TypesetFormula text={futureValue} />);
    expect(html).toContain("katex");
    expect(html).not.toContain("$$");
    expect(html).not.toContain("\\frac");
    expect(html).not.toContain("\\left");
  });
});
