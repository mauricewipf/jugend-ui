import { expect, test } from "@playwright/test"

const THEMES = ["spring", "summer", "autumn", "winter"] as const
const MODES = ["light", "dark"] as const

test.describe("Jugend UI visual regressions", () => {
  test("landing page (spring light)", async ({ page }) => {
    await page.addInitScript(() => {
      localStorage.setItem("jugend-theme", "spring")
      localStorage.setItem("jugend-mode", "light")
    })
    await page.goto("/")
    await page.waitForTimeout(300)
    await expect(page).toHaveScreenshot("landing-spring-light.png", {
      animations: "disabled",
      maxDiffPixelRatio: 0.02,
    })
  })

  for (const theme of THEMES) {
    for (const mode of MODES) {
      test(`showcase hero — ${theme} (${mode})`, async ({ page }) => {
        await page.addInitScript(
          ({ t, m }) => {
            localStorage.setItem("jugend-theme", t)
            localStorage.setItem("jugend-mode", m)
          },
          { t: theme, m: mode }
        )
        await page.goto(`/showcase?theme=${theme}`)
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
