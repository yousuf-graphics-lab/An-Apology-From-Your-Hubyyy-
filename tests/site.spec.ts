import { test, expect } from '@playwright/test'
import { defaultContent } from '../src/data'

test('opening, heartfelt letter, bouquet, and rose messages work', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { name: /For My Dearest/ })).toBeVisible()
  await page.getByRole('button', { name: 'Open Your Little Surprise' }).click()
  await expect(page.getByRole('dialog')).toBeVisible()
  await expect(page.getByText("I'm sorry, sweetheart.", { exact: true })).toBeVisible()
  await page.getByRole('button', { name: 'Close dialog' }).click()
  await page.getByRole('button', { name: 'A Bouquet for My Sweetheart' }).click()
  await expect(page.getByRole('button', { name: 'Pick rose 1' })).toBeVisible()
  await page.getByRole('button', { name: 'Pick rose 1' }).click()
  await expect(page.getByRole('status').filter({ hasText: 'You make ordinary days beautiful.' })).toBeVisible()
})

test('memory garden, gallery lightbox, and final hug work', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: /Our First Conversation/ }).click()
  await expect(page.getByRole('dialog')).toContainText('A little space for the story of how it all began.')
  await page.keyboard.press('Escape')
  await page.getByRole('button', { name: /A little room for our favorite moments/ }).click()
  await expect(page.getByRole('dialog')).toBeVisible()
  await page.getByRole('button', { name: 'Next photo' }).click()
  await expect(page.getByRole('dialog')).toContainText('The little things worth keeping')
  await page.keyboard.press('Escape')
  await page.getByRole('button', { name: 'Send a Little Hug to Yousuf' }).click()
  await expect(page.getByRole('dialog')).toContainText('Your hug has reached me, my baby girl.')
})

test('private admin is not publicly editable', async ({ page }) => {
  await page.goto('/admin')
  await expect(page.getByRole('heading', { name: 'Your little workspace.' })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Open my dashboard' })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Publish', exact: true })).toHaveCount(0)
})

test('owner can edit memories, preview, and save a private draft', async ({ page }) => {
  const user = { id: '11111111-1111-4111-8111-111111111111', aud: 'authenticated', role: 'authenticated', email: 'owner@example.test', app_metadata: {}, user_metadata: {} }
  const session = { access_token: 'eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiIxMTExMTExMS0xMTExLTQxMTEtODExMS0xMTExMTExMTExMTEiLCJleHAiOjQxMDI0NDQ4MDB9.test', refresh_token: 'test-refresh-token', token_type: 'bearer', expires_in: 3600, expires_at: 4102444800, user }
  await page.addInitScript(value => localStorage.setItem('sb-sbunyxmlttpxjoxctnxc-auth-token', JSON.stringify(value)), session)
  let saved = false
  let uploaded = false
  let signed = false
  let privateDraft = false
  const photo = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+j5ioAAAAASUVORK5CYII=', 'base64')
  await page.route('https://sbunyxmlttpxjoxctnxc.supabase.co/**', async route => {
    const request = route.request(); const url = new URL(request.url())
    const headers = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': 'GET,POST,PATCH,DELETE,OPTIONS' }
    if (request.method() === 'OPTIONS') return route.fulfill({ status: 204, headers })
    if (url.pathname.includes('/storage/v1/object/')) {
      if (url.pathname.includes('/sign/')) { signed = true; return route.fulfill({ headers, json: { signedURL: '/object/sign/samiya-little-world-drafts/memory/test.png?token=test' } }) }
      if (request.method() === 'GET') return route.fulfill({ headers, contentType: 'image/png', body: photo })
      uploaded = url.pathname.includes('/samiya-little-world-drafts/'); return route.fulfill({ headers, json: { Key: 'samiya-little-world-drafts/memory/test.png' } })
    }
    if (url.pathname.includes('samiya_little_world_admins')) return route.fulfill({ headers, json: { user_id: user.id } })
    if (url.pathname.includes('samiya_little_world')) {
      if (request.method() === 'GET') return route.fulfill({ headers, json: { content: defaultContent, updated_at: new Date().toISOString() } })
      saved = true
      const rows = request.postDataJSON() as { id: string; content: typeof defaultContent }[]
      privateDraft = rows.some(row => row.id === 'draft' && row.content.memories.some(memory => memory.title === 'A test little memory' && memory.image.startsWith('samiya-draft://')))
      return route.fulfill({ status: 201, headers, json: { id: 'draft' } })
    }
    return route.fulfill({ headers, json: {} })
  })
  await page.goto('/admin')
  await expect(page.getByRole('heading', { name: 'Make it a little more yours.' })).toBeVisible()
  await page.getByRole('button', { name: 'Memory garden', exact: true }).click()
  await page.getByRole('button', { name: 'Add memory' }).click()
  await page.getByLabel('Memory title').last().fill('A test little memory')
  await page.getByLabel('Photo (optional)').last().setInputFiles({ name: 'memory.png', mimeType: 'image/png', buffer: photo })
  await expect(page.getByRole('status').filter({ hasText: 'Photo uploaded.' })).toBeVisible()
  expect(uploaded).toBe(true)
  await page.getByRole('button', { name: 'Preview', exact: true }).click()
  await expect(page.getByText('A test little memory', { exact: true })).toBeVisible()
  await page.getByRole('button', { name: /A test little memory/ }).click()
  await expect(page.getByRole('dialog').getByRole('img', { name: 'A test little memory' })).toBeVisible()
  await page.getByRole('button', { name: 'Close dialog' }).click()
  await page.getByRole('button', { name: 'Back to editing' }).click()
  await page.getByRole('button', { name: 'Save draft', exact: true }).click()
  await expect(page.getByRole('status').filter({ hasText: 'Your draft is saved privately.' })).toBeVisible()
  expect(saved).toBe(true)
  expect(signed).toBe(true)
  expect(privateDraft).toBe(true)
})

test('mobile navigation and layout work', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/')
  await page.getByRole('button', { name: 'Open navigation' }).click()
  await expect(page.getByRole('navigation', { name: 'Main navigation' })).toBeVisible()
  await page.getByRole('link', { name: 'The Flowers', exact: true }).click()
  await expect(page.getByRole('button', { name: 'Open navigation' })).toBeVisible()
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true)
})

test('little notes are visible and compliment cards reveal a message', async ({ page }) => {
  await page.route('https://sbunyxmlttpxjoxctnxc.supabase.co/**', route => route.abort())
  await page.goto('/')
  const memory = page.getByRole('button', { name: /Our First Conversation/ })
  await expect(memory).toContainText('Some stories begin with a simple hello.')
  const card = page.getByRole('button', { name: /Your beautiful smile/ })
  await card.click()
  await expect(card).toHaveAttribute('aria-expanded', 'true')
  await expect(card).toContainText('I hope you never forget it.')
  await card.click()
  await expect(card).toHaveAttribute('aria-expanded', 'false')
  await expect(card).toContainText('A little note for you')
})

test('reduced motion keeps the bouquet, rose notes and final envelope usable', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.route('https://sbunyxmlttpxjoxctnxc.supabase.co/**', route => route.abort())
  await page.goto('/')
  await expect(page.locator('.petals').first()).toBeHidden()
  await expect(page.locator('html')).toHaveCSS('scroll-behavior', 'auto')
  await page.getByRole('button', { name: 'A Bouquet for My Sweetheart' }).click()
  await expect(page.locator('.bouquet-image-open')).toHaveCSS('opacity', '1')
  await page.getByRole('button', { name: 'Pick rose 2' }).click()
  await expect(page.getByRole('status').filter({ hasText: 'Your smile is my favorite kind of sunshine.' })).toBeVisible()
  await page.getByRole('button', { name: 'Open the envelope addressed to My baby girl' }).click()
  await expect(page.getByRole('dialog')).toContainText('Forever your Yousuf.')
})
