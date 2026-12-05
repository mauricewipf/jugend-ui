import { expect, test } from "@playwright/test"

const THEMES = ["spring", "summer", "autumn", "winter"] as const
const MODES = ["light", "dark"] as const

test.describe("Jugend UI visual regressions", () => {
  test("landing page (spring light)", async ({ page }) => {
    await page.goto("/")
    await page.evaluate(() => {
      document.documentElement.classList.remove("dark")
      document.documentElement.setAttribute("data-jugend-theme", "spring")
    })
    await page.waitForTimeout(300)
    await expect(page).toHaveScreenshot("landing-spring-light.png", {
      animations: "disabled",
      maxDiffPixelRatio: 0.02,
    })
  })

  for (const theme of THEMES) {
    for (const mode of MODES) {
      test(`showcase hero — ${theme} (${mode})`, async ({ page }) => {
        await page.goto(`/showcase?theme=${theme}`)
        await page.evaluate((m) => {
          document.documentElement.classList.toggle("dark", m === "dark")
        }, mode)
        await page.waitForTimeout(300)
        const hero = page.getByTestId("showcase-hero")
        await expect(hero).toBeVisible()
        await expect(hero).toHaveScreenshot(
          `showcase-hero-${theme}-${mode}.png`,
          {
            animations: "disabled",
            maxDiffPixelRatio: 0.02,
          }
        )
      })
    }
  }
})
