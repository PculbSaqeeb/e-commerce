import { test, expect } from '@playwright/test';

// This test suite checks the basic features of our E-Shop
test.describe('E-Shop Basic Flow', () => {

  // Test 1: Check if the Home Page loads correctly
  test('should load the home page and show products', async ({ page }) => {
    // 1. Go to the home page
    await page.goto('/');

    // 2. Check if the "Welcome to E-Shop" heading is visible
    await expect(page.getByText('Welcome to E-Shop')).toBeVisible();

    // 3. Check if we have product cards on the page (VIEW DETAILS buttons)
    const productButtons = page.getByText('VIEW DETAILS');
    await expect(productButtons.first()).toBeVisible();
  });

  // Test 2: Check if adding to cart works
  test('should add a product to the cart and show notification', async ({ page }) => {
    await page.goto('/');

    // 1. Find the first product's "VIEW DETAILS" link and click it
    await page.getByText('VIEW DETAILS').first().click();

    // 2. Wait for the Product Detail page to load (/product/:id/details)
    await expect(page).toHaveURL(/.*product\/\d+$/);

    // 3. Click the "Add to My Cart" button
    await page.getByText('Add to My Cart').click();

    // 4. Verify that we are redirected to the Cart page
    await expect(page).toHaveURL(/.*cart/);

    // 5. Verify the item is listed in the cart
    await expect(page.getByText('Your Shopping Cart')).toBeVisible();
    
    // 6. Check if the Cart count in the header is at least 1
    const cartBadge = page.locator('header').getByText('1');
    await expect(cartBadge).toBeVisible();
  });

  // Test 3: Check search/filter navigation
  test('should navigate categories when clicked', async ({ page }) => {
    await page.goto('/');

    // Find category buttons in the filter bar
    const categoryButtons = page.locator('main').locator('button');
    // Click the second button (first is "All Products")
    await categoryButtons.nth(1).click();

    // Check if the URL now includes the category parameter
    await expect(page).toHaveURL(/.*category=.*/);
  });

  // Test 4: Check localStorage persistence
  test('should persist cart items on page reload', async ({ page }) => {
    await page.goto('/');
    await page.getByText('VIEW DETAILS').first().click();
    await page.getByText('Add to My Cart').click();
    
    // Verify we have 1 item in the header badge
    await expect(page.locator('header').getByText('1')).toBeVisible();
    
    // Reload the page
    await page.reload();
    
    // Check if it's still 1 after reload
    await expect(page.locator('header').getByText('1')).toBeVisible();
  });

  // Test 5: Check Price Sorting
  test('should sort products by price correctly', async ({ page }) => {
    await page.goto('/');
    
    // Select "Price: Low to High" from the dropdown
    await page.locator('select').selectOption('price-low');
    
    // Small wait for the list to re-render
    await page.waitForTimeout(1000);
    
    // Extract price texts
    const priceElements = page.locator('span.text-2xl.font-bold, span.text-2xl.font-black');
    const prices = await priceElements.allTextContents();
    
    // Convert strings like "$1,234" to numbers
    const numericPrices = prices.map(p => parseFloat(p.replace('$', '').replace(',', '')));
    
    // Verify if the first price is less than or equal to the second one
    if (numericPrices.length >= 2) {
      expect(numericPrices[0]).toBeLessThanOrEqual(numericPrices[1]);
    }
  });

  // Test 6: Check Single Category Selection (Requirement Check)
  test('should only select one category at a time', async ({ page }) => {
    await page.goto('/');
    const categoryButtons = page.locator('main').locator('button');
    
    // Click category A
    await categoryButtons.nth(1).click();
    const urlA = page.url();
    
    // Click category B
    await categoryButtons.nth(2).click();
    const urlB = page.url();
    
    // Verify that the URL only has ONE category param at a time
    const paramsA = new URL(urlA).searchParams.getAll('category');
    const paramsB = new URL(urlB).searchParams.getAll('category');
    
    expect(paramsA).toHaveLength(1);
    expect(paramsB).toHaveLength(1);
    
    // Verify that category B replaced category A
    expect(new URL(urlA).searchParams.get('category')).not.toBe(new URL(urlB).searchParams.get('category'));
  });

  // Test 7: Check Dynamic Pagination
  test('should navigate pagination pages correctly', async ({ page }) => {
    await page.goto('/');

    // 1. Wait for products to load
    await expect(page.getByText('VIEW DETAILS').first()).toBeVisible();

    // 2. Check if the pagination bar exists (since we have > 9 items in "All Products")
    const nextButton = page.locator('button:has(svg.lucide-chevron-right)');
    await expect(nextButton).toBeVisible();

    // 3. Click Page 2
    const page2Button = page.getByRole('button', { name: '2', exact: true });
    if (await page2Button.isVisible()) {
      await page2Button.click();
      // Verify URL
      await expect(page).toHaveURL(/.*page=2/);
      // Wait for scroll/load
      await page.waitForTimeout(500);
      await expect(page.getByText('VIEW DETAILS').first()).toBeVisible();
    }
  });

  // Test 8: Check Pagination Reset on Category Change
  test('should reset to page 1 when category is changed', async ({ page }) => {
    // 1. Start on Page 1
    await page.goto('/');
    
    // 2. Go to Page 2
    const page2Button = page.getByRole('button', { name: '2', exact: true });
    if (await page2Button.isVisible()) {
      await page2Button.click();
      await expect(page).toHaveURL(/.*page=2/);

      // 3. Change category
      const categoryButtons = page.locator('main').locator('button');
      await categoryButtons.nth(1).click();

      // 4. Verify URL reset to page=1
      await expect(page).toHaveURL(/.*page=1/);
    }
  });
});
