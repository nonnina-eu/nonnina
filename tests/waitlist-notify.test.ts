import { describe, expect, it } from "vitest";
import { waitlistLocaleFromReferer } from "@/lib/waitlist-locale";

describe("waitlistLocaleFromReferer", () => {
  it("defaults to Italian", () => {
    expect(waitlistLocaleFromReferer(null)).toBe("it");
    expect(waitlistLocaleFromReferer("not-a-url")).toBe("it");
  });

  it("reads locale from the landing path", () => {
    expect(waitlistLocaleFromReferer("https://www.nonnina.eu/")).toBe("it");
    expect(waitlistLocaleFromReferer("https://www.nonnina.eu/en#waitlist")).toBe("en");
    expect(waitlistLocaleFromReferer("https://www.nonnina.eu/ro/privacy")).toBe("ro");
  });
});