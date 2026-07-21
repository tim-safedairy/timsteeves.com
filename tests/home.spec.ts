import { test, expect } from '@playwright/test'

test.describe('timsteeves.com', () => {
  test('home page loads with hero section', async ({ page }) => {
    await page.goto('/')
    await expect(page.getByRole('heading', { name: "Hi, I'm Tim Steeves" })).toBeVisible()
    await expect(page.getByRole('link', { name: 'View My Experience' })).toBeVisible()
    await expect(page.getByRole('link', { name: "Let's Work Together" })).toBeVisible()
  })

  test('experience page loads', async ({ page }) => {
    await page.goto('/experience')
    await expect(page.getByRole('heading', { name: 'Professional Experience' })).toBeVisible()
  })

  test('projects page loads', async ({ page }) => {
    await page.goto('/projects')
    await expect(page.getByRole('heading', { name: 'Featured Projects' })).toBeVisible()
  })

  test('contact page loads with form', async ({ page }) => {
    await page.goto('/contact')
    await expect(page.getByRole('heading', { name: 'Get In Touch' })).toBeVisible()
    await expect(page.getByLabel('Name')).toBeVisible()
    await expect(page.getByRole('textbox', { name: 'Email' })).toBeVisible()
    await expect(page.getByLabel('Message')).toBeVisible()
  })

  test('navigation works between pages', async ({ page }) => {
    await page.goto('/')
    await page.getByRole('link', { name: 'Experience' }).first().click()
    await expect(page.getByRole('heading', { name: 'Professional Experience' })).toBeVisible()
    
    await page.getByRole('link', { name: 'Projects' }).first().click()
    await expect(page.getByRole('heading', { name: 'Featured Projects' })).toBeVisible()
    
    await page.getByRole('link', { name: 'Contact' }).first().click()
    await expect(page.getByRole('heading', { name: 'Get In Touch' })).toBeVisible()
  })

  test('dark mode toggle works', async ({ page }) => {
    await page.goto('/')
    const themeToggle = page.getByRole('button', { name: 'Toggle theme' }).first()
    await themeToggle.click()
    await expect(page.locator('html')).toHaveClass(/dark/)
  })
})
