// @vitest-environment node
import { describe, expect, it } from "vitest";
import { NextRequest } from "next/server";
import { unstable_doesMiddlewareMatch } from "next/experimental/testing/server";
import { config, middleware } from "./middleware";

const BASE = "https://tenerifejoy.com";

function run(path: string, acceptLanguage = "en") {
  return middleware(
    new NextRequest(`${BASE}${path}`, { headers: { "accept-language": acceptLanguage } })
  );
}

describe("middleware", () => {
  it("redirects paths without a locale to the visitor's language", () => {
    expect(run("/tours").headers.get("location")).toBe(`${BASE}/en/tours`);
    expect(run("/tours", "pl-PL,pl;q=0.9").headers.get("location")).toBe(`${BASE}/pl/tours`);
  });

  it("redirects the site root to the locale home without a trailing slash", () => {
    expect(run("/").headers.get("location")).toBe(`${BASE}/en`);
  });

  it("keeps the query string when redirecting", () => {
    expect(run("/tours?utm_source=ads").headers.get("location")).toBe(
      `${BASE}/en/tours?utm_source=ads`
    );
  });

  it("permanently redirects the legacy /uk segment to /ua", () => {
    const response = run("/uk/tours/55");
    expect(response.status).toBe(308);
    expect(response.headers.get("location")).toBe(`${BASE}/ua/tours/55`);
  });

  it("passes localized paths through and exposes the locale for <html lang>", () => {
    const response = run("/pl/tours/55");
    expect(response.headers.get("location")).toBeNull();
    expect(response.headers.get("x-middleware-request-x-locale")).toBe("pl");
  });

  it("does not run for public files, API routes and SEO files", () => {
    for (const url of [
      "/transfers/mercedes-sprinter-8.jpg",
      "/blog/best-things-to-do-in-tenerife/loro-parque.webp",
      "/api/atlantico/tours",
      "/robots.txt",
      "/sitemap.xml",
    ]) {
      expect(unstable_doesMiddlewareMatch({ config, url }), url).toBe(false);
    }
    expect(unstable_doesMiddlewareMatch({ config, url: "/tours" })).toBe(true);
  });
});
