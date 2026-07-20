import { test, expect } from '@playwright/test'

test.describe('timsteeves.com', () => {
  test('home page loads and has hero section', async ({ page }) => {
    await page.goto('/')
    await expect(page.locator('h1')).toContainText('Tim Steeves')
    await expect(page.locator('p')).toContainText('Product Owner')
    await expect(page.locator('a[href="/experience"]')).toBeVisible()
    await expect(page.locator('a[href="/contact"]')).toBeVisible()
  })

  test('experience page loads', async ({ page }) => {
    await page.goto('/experience')
    await expect(page.locator('h1')).toContainText('Professional Experience')
    await expect(page.locator('a[href="/"]')).toBeVisible()
  })

  test('projects page loads', async ({ page }) => {
    await page.goto('/projects')
    await expect(page.locator('h1')).toContainText('Featured Projects')
    await expect(page.locator('a[href="/"]')).toBeVisible()
  })

  test('contact page loads with form', async ({ page }) => {
    await page.goto('/contact')
    await expect(page.locator('h1')).toContainText('Get In Touch')
    await expect(page.locator('#name')).toBeVisible()
    await expect(page.locator('#email')).toBeVisible()
    await expect(page.locator('#message')).toBeVisible()
  })

  test('navigation works between pages', async ({ page }) => {
    await page.goto('/')
    await page.locator('a[href="/experience"]').click()
    await expect(page.locator('h1')).toContainText('Professional Experience')
    
    await page.locator('a[href="/projects"]').click()
    await expect(page.locator('h1')).toContainText('Featured Projects')
    
    await page.locator('a[href="/contact"]').click()
    await expect(page.locator('h1')).toContainText('Get In Touch')
  })

  test('dark mode toggle works', async ({ page }) => {
    await page.goto('/')
    const themeToggle = page.locator('[aria-label="Toggle theme"]')
    await themeToggle.click()
    await expect(page.locator('html')).toHaveClass(/dark/)
  })
})
