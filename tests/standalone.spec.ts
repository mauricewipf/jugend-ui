import { expect, test } from "@playwright/test"

test.describe("Jugend UI standalone runtime", () => {
  test("restores injected SVG frames and ornaments after textContent/innerHTML updates without resize", async ({
    page,
  }) => {
    await page.goto("/showcase/standalone")

    // Wait for initial enhancement to complete
    const badge = page.locator(".badge").first()
    const btn = page.locator("section .btn").first()
    const heading = page.locator(".heading-whiplash").first()
    const card = page.locator(".card").first()

    await expect(badge.locator(":scope > [data-jugend-svg]")).toHaveCount(1)
    await expect(btn.locator(":scope > [data-jugend-svg]")).toHaveCount(1)
    await expect(
      heading.locator(':scope > [data-jugend-ornament="flourish"]')
    ).toHaveCount(1)
    await expect(card.locator(":scope > [data-jugend-svg]")).toHaveCount(2)

    // Lock dimensions so ResizeObserver will NOT fire when textContent/innerHTML changes
    await page.evaluate(() => {
      const lockSize = (el: HTMLElement | null) => {
        if (!el) return
        const rect = el.getBoundingClientRect()
        el.style.width = `${rect.width}px`
        el.style.height = `${rect.height}px`
      }
      lockSize(document.querySelector<HTMLElement>(".badge"))
      lockSize(document.querySelector<HTMLElement>("section .btn"))
      lockSize(document.querySelector<HTMLElement>(".heading-whiplash"))
      lockSize(document.querySelector<HTMLElement>(".card"))
    })

    // Overwrite textContent / innerHTML (simulating a post-init i18n script)
    await page.evaluate(() => {
      const badgeEl = document.querySelector<HTMLElement>(".badge")
      const btnEl = document.querySelector<HTMLElement>("section .btn")
      const headingEl = document.querySelector<HTMLElement>(".heading-whiplash")
      const cardEl = document.querySelector<HTMLElement>(".card")

      if (badgeEl) badgeEl.textContent = "Updated"
      if (btnEl) btnEl.textContent = "Updated"
      if (headingEl) headingEl.textContent = "Updated Heading"
      if (cardEl) cardEl.innerHTML = '<div class="card-content">Updated</div>'
    })

    // Frames and ornaments must be restored automatically without resize or JugendUI.refresh()
    await expect(badge).toContainText("Updated")
    await expect(badge.locator(":scope > [data-jugend-svg]")).toHaveCount(1)
    await expect(badge.locator(":scope > [data-jugend-svg]")).toHaveClass(
      /is-measured/
    )

    await expect(btn).toContainText("Updated")
    await expect(btn.locator(":scope > [data-jugend-svg]")).toHaveCount(1)
    await expect(btn.locator(":scope > [data-jugend-svg]")).toHaveClass(
      /is-measured/
    )

    await expect(heading).toContainText("Updated Heading")
    await expect(
      heading.locator(':scope > [data-jugend-ornament="flourish"]')
    ).toHaveCount(1)

    await expect(card).toContainText("Updated")
    await expect(card.locator(":scope > [data-jugend-svg]")).toHaveCount(2)
  })

  test("does not re-inject frame or loop when data-jugend-frame is set to none", async ({
    page,
  }) => {
    await page.goto("/showcase/standalone")

    const btn = page.locator("section .btn").first()
    await expect(btn.locator(":scope > [data-jugend-svg]")).toHaveCount(1)

    // Track mutation count to verify no infinite loop occurs
    const mutationCount = await page.evaluate(async () => {
      const btnEl = document.querySelector<HTMLElement>("section .btn")!
      let count = 0
      const obs = new MutationObserver((records) => {
        count += records.length
      })
      obs.observe(btnEl, { childList: true, attributes: true })
      btnEl.setAttribute("data-jugend-frame", "none")
      await new Promise((r) => setTimeout(r, 150))
      obs.disconnect()
      return count
    })

    await expect(btn.locator(":scope > [data-jugend-svg]")).toHaveCount(0)
    expect(mutationCount).toBeLessThan(10)
  })
})
