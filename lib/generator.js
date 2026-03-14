const languageExtensions = {
  javascript: "spec.js",
  python: "py",
  java: "java",
  csharp: "cs"
};

function pascalCase(input) {
  return input
    .replace(/[^a-zA-Z0-9]+/g, " ")
    .split(" ")
    .filter(Boolean)
    .map((part) => part[0].toUpperCase() + part.slice(1).toLowerCase())
    .join("");
}

function buildCommonNotes(scan) {
  const { detectedElements } = scan;

  return [
    `Detected ${detectedElements.buttons} buttons and ${detectedElements.inputs} inputs.`,
    `Forms: ${detectedElements.forms}, Links: ${detectedElements.links}, Dropdowns: ${detectedElements.dropdowns}.`,
    `Navigation regions found: ${detectedElements.navigation}.`
  ].join(" ");
}

function playwrightTemplate(scan, language) {
  if (language === "csharp") {
    return `using Microsoft.Playwright;

public class ${pascalCase(scan.title)}Tests
{
    public async Task SmokeTestAsync(IPage page)
    {
        await page.GotoAsync("${scan.url}");
        await Expect(page.Locator("body")).ToBeVisibleAsync();
        await page.Locator("button").First.ClickAsync();
    }
}`;
  }

  return `import { test, expect } from "@playwright/test";

test.describe("${scan.title}", () => {
  test("page loads successfully", async ({ page }) => {
    await page.goto("${scan.url}");
    await expect(page.locator("body")).toBeVisible();
  });

  test("navigation and key actions stay interactive", async ({ page }) => {
    await page.goto("${scan.url}");
    await expect(page.locator("nav, header")).toBeVisible();
    await page.locator("button").first().click();
  });

  test("negative validation path is handled", async ({ page }) => {
    await page.goto("${scan.url}");
    await page.locator("button").first().click();
    await expect(page.locator("body")).toContainText(/error|invalid|required|warning/i);
  });
});`;
}

function cypressTemplate(scan) {
  return `describe("${scan.title}", () => {
  beforeEach(() => {
    cy.visit("${scan.url}");
  });

  it("loads the page", () => {
    cy.get("body").should("be.visible");
  });

  it("checks navigation and primary actions", () => {
    cy.get("nav, header").should("exist");
    cy.get("button").first().click({ force: true });
  });

  it("covers the negative path", () => {
    cy.get("button").first().click({ force: true });
    cy.contains(/error|invalid|required|warning/i).should("exist");
  });
});`;
}

function seleniumTemplate(scan, language) {
  if (language === "java") {
    return `import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.chrome.ChromeDriver;

public class ${pascalCase(scan.title)}Test {
  public static void main(String[] args) {
    WebDriver driver = new ChromeDriver();
    driver.get("${scan.url}");
    driver.findElement(By.tagName("body"));
    driver.findElements(By.tagName("button")).get(0).click();
    driver.quit();
  }
}`;
  }

  return `from selenium import webdriver
from selenium.webdriver.common.by import By

driver = webdriver.Chrome()
driver.get("${scan.url}")

assert driver.find_element(By.TAG_NAME, "body")
driver.find_elements(By.TAG_NAME, "button")[0].click()

driver.quit()`;
}

export function generateTestSuite(scan, framework, language) {
  let code = "";

  if (framework === "playwright") {
    code = playwrightTemplate(scan, language);
  } else if (framework === "cypress") {
    code = cypressTemplate(scan);
  } else {
    code = seleniumTemplate(scan, language);
  }

  const summary = `Generated ${framework} tests in ${language} for ${scan.url}. ${buildCommonNotes(scan)}`;

  return {
    code,
    summary,
    extension: languageExtensions[language] || "txt"
  };
}
