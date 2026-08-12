import {test, expect} from '@playwright/test'

test('API Micking Test', async({page}) =>{

    await page.route('*/**/api/v1/fruits', async route => {

        const mockData = [
            {
                name: 'JackFruit',
                id: 101
            },
            {
                name: 'Custard Apple',
                id: 104
            },
            {
                name: 'Banana',
                id: 108
            }
        ];

        await route.fulfill({
            status: 200,
            contentType: 'application/json',
            body: JSON.stringify(mockData)
        });
    })

    await page.goto('https://demo.playwright.dev/api-mocking');
    await page.waitForTimeout(5000);
    await expect(page.getByText('Custard Apple')).toBeVisible();
})

