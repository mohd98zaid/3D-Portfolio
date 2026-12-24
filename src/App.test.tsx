import { describe, it, expect, vi } from "vitest";
import { handleTouchMove } from "./components/Character/utils/mouseUtils";
import { portfolioData } from "./data/portfolioContent";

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
