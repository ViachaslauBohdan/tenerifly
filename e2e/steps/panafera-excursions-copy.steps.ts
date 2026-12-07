import { Given, Then } from "@cucumber/cucumber";
import assert from "node:assert/strict";
import type { CustomWorld } from "../support/world";

Given(
  "I open the PanaFera tours page in locale {string}",
  async function (this: CustomWorld, locale: string) {
    const url = `${this.baseUrl}/${locale}/tours`;
    const response = await this.page.goto(url, {
      waitUntil: "networkidle",
      timeout: 120_000,
    });

    assert.ok(response, `No response from ${url}`);
    assert.ok(response.status() < 500, `Tours page returned ${response.status()}`);
    await this.page.locator("#panafera-recommendations-title").waitFor({
      state: "visible",
      timeout: 30_000,
    });
  }
);

Then(
  "the PanaFera recommendations should appear after the catalog as one text paragraph without tiles",
  async function (this: CustomWorld) {
    const section = this.page.locator(
      'section[aria-labelledby="panafera-recommendations-title"]'
    );
    const paragraphs = section.locator("p");
    const copy = await paragraphs.first().innerText();
    const appearsAfterCatalog = await this.page.evaluate(() => {
      const catalog = document.querySelector("#tour-catalog");
      const recommendations = document.querySelector(
        'section[aria-labelledby="panafera-recommendations-title"]'
      );

      return Boolean(
        catalog &&
          recommendations &&
          catalog.compareDocumentPosition(recommendations) &
            Node.DOCUMENT_POSITION_FOLLOWING
      );
    });

    assert.ok(appearsAfterCatalog, "Recommendations should follow the tours catalog");
    assert.equal(await paragraphs.count(), 1, "Expected one continuous text paragraph");
    assert.equal(await section.locator("article").count(), 0, "Tiles must not be rendered");
    assert.equal(await section.locator("a, button").count(), 0, "Recommendation tiles and CTAs must not be rendered");
    for (const price of ["44", "78", "40", "28", "50", "30", "60", "120"]) {
      assert.ok(copy.includes(price), `Recommendation copy is missing price ${price}`);
    }
  }
);
