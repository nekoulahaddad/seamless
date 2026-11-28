import { expect, test } from '@playwright/test';

const expected=['hero','about','expertise','approach','markets','why-work-with-us','team','contact'];
for(const javaScriptEnabled of [true,false]) {
  test(`approved homepage is available with scripts ${javaScriptEnabled?'enabled':'disabled'}`,async({browser})=>{
    const context=await browser.newContext({javaScriptEnabled,reducedMotion:'reduce'});
    const page=await context.newPage();
    await page.goto('/');
    expect(await page.locator('main > section').evaluateAll(nodes=>nodes.map(node=>node.id))).toEqual(expected);
    await expect(page.locator('#hero h1')).toContainText('Connecting Pharmaceutical Innovation');
    await expect(page.locator('#markets')).toContainText('Strategic Network');
    await expect(page.locator('#why-work-with-us')).toContainText('Pharmaceutical specialization');
    const team=page.getByRole('region',{name:'Our Team'});
    await expect(team.getByRole('heading',{level:3})).toHaveText(['Dr. Hazem Heswani','Dr. Miray Haddad']);
    await expect(team.locator('img')).toHaveCount(2);
    await expect(page.locator('.site-header > nav a[href="#team"]')).toHaveText('Our Team');
    await expect(page.locator('.menu-link[href="#team"]')).toHaveText('Our Team');
    await expect(page.locator('#contact')).toContainText('Copy Email Address');
    await expect(page.locator('footer').getByRole('link',{name:'NMAX'})).toHaveAttribute('target','_blank');
    await expect(page.locator('footer').getByRole('link',{name:/Privacy Policy|Terms & Conditions/})).toHaveCount(0);
    await context.close();
  });
}
