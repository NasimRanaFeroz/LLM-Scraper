import { chromium } from 'playwright'

// Simple demo without LLM to show how the browser automation works
const browser = await chromium.launch({ headless: false })

const page = await browser.newPage()
await page.goto('https://news.ycombinator.com')

console.log('Opened Hacker News...')
await page.waitForTimeout(3000)

// Extract data using plain Playwright (no LLM)
const stories = await page.evaluate(() => {
  const items = Array.from(document.querySelectorAll('.athing')).slice(0, 5)
  return items.map((item) => {
    const titleEl = item.querySelector('.titleline a')
    const scoreEl = item.nextElementSibling?.querySelector('.score')
    const userEl = item.nextElementSibling?.querySelector('.hnuser')

    return {
      title: titleEl?.textContent || '',
      points: parseInt(scoreEl?.textContent || '0'),
      by: userEl?.textContent || '',
    }
  })
})

console.log('\nTop 5 HN Stories (without LLM):')
console.log(stories)

await browser.close()
