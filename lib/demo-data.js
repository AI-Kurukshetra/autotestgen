export const demoUser = {
  id: "00000000-0000-0000-0000-000000000001",
  email: "demo@autotestgen.ai",
  full_name: "Demo QA Lead",
  plan: "Pro Trial",
  monthly_scan_limit: 100,
  scans_used: 12,
  api_usage: 18420,
  created_at: "2026-03-01T10:00:00.000Z"
};

export const demoProjects = [
  {
    id: "10000000-0000-0000-0000-000000000001",
    user_id: demoUser.id,
    name: "Growth Checkout",
    target_url: "https://app.example.com/checkout",
    created_at: "2026-03-10T10:00:00.000Z"
  },
  {
    id: "10000000-0000-0000-0000-000000000002",
    user_id: demoUser.id,
    name: "Onboarding Flow",
    target_url: "https://app.example.com/signup",
    created_at: "2026-03-11T10:00:00.000Z"
  }
];

export const demoScans = [
  {
    id: "20000000-0000-0000-0000-000000000001",
    user_id: demoUser.id,
    project_id: demoProjects[0].id,
    url: "https://app.example.com/checkout",
    framework: "playwright",
    language: "javascript",
    status: "completed",
    detected_elements: {
      buttons: 5,
      inputs: 3,
      forms: 1,
      links: 7,
      dropdowns: 1,
      navigation: 1,
      highlights: ["Primary checkout form", "Payment CTA", "Promo code toggle", "Top navigation"]
    },
    created_at: "2026-03-14T04:50:00.000Z"
  },
  {
    id: "20000000-0000-0000-0000-000000000002",
    user_id: demoUser.id,
    project_id: demoProjects[1].id,
    url: "https://app.example.com/signup",
    framework: "selenium",
    language: "python",
    status: "completed",
    detected_elements: {
      buttons: 4,
      inputs: 4,
      forms: 1,
      links: 5,
      dropdowns: 0,
      navigation: 1,
      highlights: ["Signup form", "Password validation", "Plan picker", "Terms link"]
    },
    created_at: "2026-03-13T18:12:00.000Z"
  }
];

export const demoGeneratedTests = [
  {
    id: "30000000-0000-0000-0000-000000000001",
    user_id: demoUser.id,
    scan_id: demoScans[0].id,
    url: demoScans[0].url,
    framework: "playwright",
    language: "javascript",
    summary: "Checkout flow with page load, payment CTA, promo validation, and navigation assertions.",
    status: "ready",
    generated_code: `import { test, expect } from "@playwright/test";

test.describe("Checkout page", () => {
  test("loads the checkout experience", async ({ page }) => {
    await page.goto("https://app.example.com/checkout");
    await expect(page.getByRole("heading")).toBeVisible();
  });

  test("submits the primary checkout form", async ({ page }) => {
    await page.goto("https://app.example.com/checkout");
    await page.getByRole("textbox").first().fill("demo@autotestgen.ai");
    await page.getByRole("button", { name: /pay|checkout|continue/i }).click();
    await expect(page.locator("body")).toContainText(/order|confirmation|success/i);
  });
});`,
    created_at: "2026-03-14T04:50:30.000Z",
    updated_at: "2026-03-14T04:50:30.000Z"
  },
  {
    id: "30000000-0000-0000-0000-000000000002",
    user_id: demoUser.id,
    scan_id: demoScans[1].id,
    url: demoScans[1].url,
    framework: "selenium",
    language: "python",
    summary: "Signup coverage with page load, field validation, CTA interaction, and negative path assertions.",
    status: "draft",
    generated_code: `from selenium import webdriver
from selenium.webdriver.common.by import By

driver = webdriver.Chrome()
driver.get("https://app.example.com/signup")
driver.find_element(By.TAG_NAME, "input").send_keys("demo@autotestgen.ai")
driver.find_elements(By.TAG_NAME, "button")[0].click()
assert driver.find_element(By.TAG_NAME, "body")
driver.quit()`,
    created_at: "2026-03-13T18:12:24.000Z",
    updated_at: "2026-03-13T18:12:24.000Z"
  }
];

export const demoUsage = {
  scanMinutesSaved: "18h",
  apiUsageMonth: "18,420 tokens",
  successRate: "98.4%",
  frameworksUsed: ["Playwright", "Selenium", "Cypress"]
};
