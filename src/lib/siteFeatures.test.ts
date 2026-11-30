import { describe, expect, it } from "vitest";
import robots from "@/app/robots";
import { BLOG_ENABLED } from "./siteFeatures";

describe("site features", () => {
  it("keeps the blog off the public site", () => {
    expect(BLOG_ENABLED).toBe(false);
  });

  it("lets crawlers read the editorial blog", () => {
    const spec = robots();
    const rules = Array.isArray(spec.rules) ? spec.rules[0] : spec.rules;
    const disallow = Array.isArray(rules.disallow)
      ? rules.disallow
      : rules.disallow
        ? [rules.disallow]
        : [];
    expect(disallow).not.toContain("/blog");
    expect(disallow).not.toContain("/en/blog");
    expect(disallow).not.toContain("/pl/blog");
  });
});
