import assert from "node:assert/strict";
import test from "node:test";
import { getLocale, getTranslatedPath } from "@/shared/i18n/locale";

test("only /pl and the paths below it are Polish", () => {
  assert.equal(getLocale("/pl"), "pl");
  assert.equal(getLocale("/pl/about"), "pl");
  assert.equal(getLocale("/"), "en");
  assert.equal(getLocale("/players"), "en");
});

test("a page translates to the same page in the other language", () => {
  for (const [en, pl] of [["/", "/pl"], ["/about", "/pl/about"], ["/projects/lamy", "/pl/projects/lamy"]]) {
    assert.equal(getTranslatedPath("pl", en), pl);
    assert.equal(getTranslatedPath("en", pl), en);
    assert.equal(getTranslatedPath("pl", pl), pl);
  }
});
