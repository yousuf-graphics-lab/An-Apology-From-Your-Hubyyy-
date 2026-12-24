import { defineConfig } from '@playwright/test'
import chromium, { inflate } from '@sparticuz/chromium'
import { existsSync } from 'node:fs'
import { join } from 'node:path'

const executablePath = await chromium.executablePath()
const libraryRoot = await inflate(join(process.cwd(), 'node_modules/@sparticuz/chromium/bin/al2023.tar.br'))
const libraryPath = existsSync(join(libraryRoot, 'lib/libnspr4.so')) ? join(libraryRoot, 'lib') : undefined

export default defineConfig({
  testDir: './tests',
  timeout: 60000,
  use: { baseURL: 'http://127.0.0.1:5173', headless: true, launchOptions: { executablePath, args: chromium.args, env: { ...process.env, ...(libraryPath ? { LD_LIBRARY_PATH: libraryPath } : {}) } }, screenshot: 'only-on-failure' },
  webServer: { command: 'npm run dev', url: 'http://127.0.0.1:5173', reuseExistingServer: true, timeout: 30000 },
})
