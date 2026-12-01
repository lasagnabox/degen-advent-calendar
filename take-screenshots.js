import { chromium } from 'playwright';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));

async function takeScreenshots() {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext();
  
  const url = 'http://localhost:43891';
  
  console.log('📸 Taking screenshots...\n');

  // Mobile viewport (375px)
  console.log('1. Mobile view (375px wide)...');
  const mobilePage = await context.newPage();
  await mobilePage.setViewportSize({ width: 375, height: 812 });
  await mobilePage.goto(url);
  await mobilePage.waitForLoadState('networkidle');
  await mobilePage.waitForTimeout(500);
  await mobilePage.screenshot({ 
    path: join(__dirname, 'screenshot-mobile.png'),
    fullPage: true
  });
  await mobilePage.close();
  console.log('   ✅ Saved screenshot-mobile.png\n');

  // Desktop viewport
  console.log('2. Desktop view (1440px wide)...');
  const desktopPage = await context.newPage();
  await desktopPage.setViewportSize({ width: 1440, height: 900 });
  await desktopPage.goto(url);
  await desktopPage.waitForLoadState('networkidle');
  await desktopPage.waitForTimeout(500);
  await desktopPage.screenshot({ 
    path: join(__dirname, 'screenshot-desktop.png'),
    fullPage: false
  });
  await desktopPage.close();
  console.log('   ✅ Saved screenshot-desktop.png\n');

  // Door opening animation
  console.log('3. Door opening animation (mid-reveal)...');
  const animPage = await context.newPage();
  await animPage.setViewportSize({ width: 1440, height: 900 });
  await animPage.goto(url);
  await animPage.waitForLoadState('networkidle');
  await animPage.waitForTimeout(500);
  
  const firstDoor = await animPage.locator('.door').first();
  await firstDoor.click();
  
  await animPage.waitForTimeout(1000);
  
  await animPage.screenshot({ 
    path: join(__dirname, 'screenshot-animation.png'),
    fullPage: false
  });
  await animPage.close();
  console.log('   ✅ Saved screenshot-animation.png\n');

  await browser.close();
  console.log('✅ All screenshots captured!\n');
}

takeScreenshots().catch(error => {
  console.error('Error taking screenshots:', error);
  process.exit(1);
});
