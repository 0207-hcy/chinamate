const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const path = require('node:path');
const { pathToFileURL } = require('node:url');

const [playwright, executablePath] = process.argv.slice(2);
const { chromium } = require(playwright);
const url = pathToFileURL(path.join(__dirname, 'index.html'));
const output = path.join(__dirname, 'screens');

async function main() {
  await fs.mkdir(output, { recursive: true });
  const browser = await chromium.launch({ executablePath, headless: true });
  try {
    const page = await browser.newPage({ viewport: { width: 1450, height: 1080 }, deviceScaleFactor: 2 });
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.goto(url.href);
    const screens = await page.locator('.art').evaluateAll(arts => arts.map(art => ({
      id: art.id,
      number: art.querySelector('figcaption span').textContent,
    })));
    assert.equal(screens.length, 22);
    assert.equal(new Set(screens.map(screen => screen.id)).size, screens.length);
    await page.locator('#overview').screenshot({ path: path.join(__dirname, 'overview.png') });

    await page.setViewportSize({ width: 390, height: 844 });
    for (const { id, number } of screens) {
      const single = new URL(url);
      single.searchParams.set('screen', id);
      await page.goto(single.href);
      const phone = page.locator('.phone');
      const size = await phone.evaluate(element => {
        const logo = element.querySelector('.logo');
        const content = element.querySelector('.screen');
        const orb = element.querySelector('.orb');
        const nav = element.querySelector('.nav');
        const last = content.lastElementChild.getBoundingClientRect();
        const overlaps = floating => {
          if (!floating) return false;
          const rect = floating.getBoundingClientRect();
          return last.bottom > rect.top && last.right > rect.left && last.left < rect.right;
        };
        return {
          width: element.scrollWidth, height: element.scrollHeight,
          logoLoaded: logo.complete && logo.naturalWidth > 0,
          imagesLoaded: [...element.querySelectorAll('img')].every(image => image.complete && image.naturalWidth),
          nav: nav ? [...nav.querySelectorAll('.tab')].map(tab => tab.textContent) : [],
          orbOverlap: overlaps(orb), navOverlap: overlaps(nav),
        };
      });
      assert.equal(size.width, 390, `${id}: horizontal overflow`);
      assert(size.logoLoaded && size.imagesLoaded, `${id}: missing image`);
      assert(!size.navOverlap && !size.orbOverlap, `${id}: floating control overlaps content`);
      if (size.nav.length) assert.deepEqual(size.nav, ['Home', 'Tasks', 'Explore', 'Me']);
      await phone.screenshot({ path: path.join(output, `${number}-${id}.png`) });
      console.log(`${number} ${id}: ${size.width}×${size.height}`);
    }
    assert.deepEqual(errors, []);
  } finally {
    await browser.close();
  }
}

main().catch(error => { console.error(error); process.exitCode = 1; });
