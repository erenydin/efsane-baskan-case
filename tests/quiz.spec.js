const { test, expect } = require('@playwright/test');

test('Manager Quiz end-to-end verification', async ({ page }) => {
  // Projeyi yayınladıktan sonra buradaki URL'i canlı Vercel/Netlify linkinle değiştir.
  await page.goto('https://erenydin.github.io/efsane-baskan-case/'); 

  // Quizin olduğu bölüme kaydır
  await page.locator('#quiz').scrollIntoViewIfNeeded();

  // Soru 1: A şıkkını seç (Index 0)
  await page.locator('#q0 .opt').nth(0).click();
  
  // Soru 2: B şıkkını seç (Index 1)
  await page.locator('#q1 .opt').nth(1).click();
  
  // Soru 3: C şıkkını seç (Index 2)
  await page.locator('#q2 .opt').nth(2).click();

  // Sonuç ekranının görünür olduğunu doğrula
  const resultBlock = page.locator('#result');
  await expect(resultBlock).toHaveClass(/active/);

  // Doğru sonucun (A, B ve C seçilince The Culture Architect çıkar) ekrana yazdırıldığını doğrula
  await expect(page.locator('#r-title')).toHaveText('The Culture Architect');
});