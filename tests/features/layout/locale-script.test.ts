import assert from "node:assert/strict";
import test from "node:test";
import { getLocaleScript } from "@/features/layout/locale-script";

interface Visit {
  pathname?: string;
  languages: string[];
  saved?: string;
  basePath?: string;
}

/** Runs the script and returns the address it redirects to, or null. */
function getRedirect({ pathname = "/", languages, saved, basePath = "" }: Visit): string | null {
  let target: string | null = null;
  const location = { pathname, search: "?a=1", hash: "", replace: (url: string) => { target = url; } };

  new Function("location", "navigator", "localStorage", getLocaleScript(basePath))(
    location,
    { languages },
    { locale: saved },
  );

  return target;
}

test("the first Polish or English browser language decides", () => {
  assert.equal(getRedirect({ languages: ["pl-PL", "en-US"] }), "/pl?a=1");
  assert.equal(getRedirect({ languages: ["de-DE", "pl"] }), "/pl?a=1");
  assert.equal(getRedirect({ languages: ["en-US", "pl"] }), null);
  assert.equal(getRedirect({ languages: ["de-DE"] }), null);
});

test("the saved choice wins over the browser languages", () => {
  assert.equal(getRedirect({ languages: ["pl"], saved: "en" }), null);
  assert.equal(getRedirect({ languages: ["en"], saved: "pl" }), "/pl?a=1");
});

test("only the home page redirects, also under a base path", () => {
  assert.equal(getRedirect({ pathname: "/about", languages: ["pl"] }), null);
  assert.equal(getRedirect({ pathname: "/portfolio/", basePath: "/portfolio", languages: ["pl"] }), "/portfolio/pl?a=1");
  assert.equal(getRedirect({ pathname: "/portfolio/about", basePath: "/portfolio", languages: ["pl"] }), null);
});
