import { describe, it, expect, vi } from "vitest";
import { handleTouchMove } from "./components/Character/utils/mouseUtils";
import { portfolioData } from "./data/portfolioContent";
import {
  GCC_RESUME_URL,
  GLOBAL_RESUME_URL,
  detectCountryCode,
  getResumeUrlForCountry,
  getResumeUrlOverride,
  isGccTimezone,
} from "./utils/resume";

describe("portfolioData", () => {
  it("contains metrics, career, certification, and project entries with valid links and local images", () => {
    expect(portfolioData.metrics.length).toBeGreaterThan(0);
    expect(portfolioData.career.length).toBeGreaterThan(0);
    expect(portfolioData.certifications.length).toBeGreaterThan(0);
    expect(portfolioData.projects.length).toBeGreaterThan(0);
    for (const project of portfolioData.projects) {
      expect(project.title).toBeTruthy();
      if (project.image) {
        expect(project.image).toMatch(/^\/images\//);
      }
      expect(project.link).toMatch(/^https?:\/\//);
    }
  });
});

describe("handleTouchMove", () => {
  it("ignores touch events with no active touches", () => {
    const setter = vi.fn();
    handleTouchMove({ touches: [] } as unknown as TouchEvent, setter);
    expect(setter).not.toHaveBeenCalled();
  });
});

describe("resume geo-detection", () => {
  it("maps GCC countries to the Gulf CV and others to Global", () => {
    expect(getResumeUrlForCountry("AE")).toBe(GCC_RESUME_URL);
    expect(getResumeUrlForCountry("sa")).toBe(GCC_RESUME_URL);
    expect(getResumeUrlForCountry("IN")).toBe(GLOBAL_RESUME_URL);
    expect(getResumeUrlForCountry(null)).toBe(GLOBAL_RESUME_URL);
  });

  it("supports ?region= query overrides", () => {
    expect(getResumeUrlOverride("?region=gcc")).toBe(GCC_RESUME_URL);
    expect(getResumeUrlOverride("?region=uae")).toBe(GCC_RESUME_URL);
    expect(getResumeUrlOverride("?region=global")).toBe(GLOBAL_RESUME_URL);
    expect(getResumeUrlOverride("")).toBeNull();
  });

  it("detects GCC timezones as an offline fallback", () => {
    expect(isGccTimezone("Asia/Dubai")).toBe(true);
    expect(isGccTimezone("Asia/Riyadh")).toBe(true);
    expect(isGccTimezone("Asia/Kolkata")).toBe(false);
  });

  it("falls back to secondary IP providers when the first fails", async () => {
    const mockFetch = vi
      .fn()
      .mockResolvedValueOnce(null)
      .mockResolvedValueOnce({ country_code: "QA" });
    await expect(detectCountryCode(mockFetch)).resolves.toBe("QA");
    expect(mockFetch).toHaveBeenCalledTimes(2);
  });
});
