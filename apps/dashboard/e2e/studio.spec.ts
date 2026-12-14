import { test, expect } from '@playwright/test';

test.describe('Design Guard Studio E2E', () => {
  test('navigates all 3 tabs, runs AST check/migration, and verifies no console errors', async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(err.message));

    await page.goto('/');
    await expect(page.getByRole('heading', { name: 'Design Guard Studio' })).toBeVisible();

    const playgroundPanel = page.getByRole('tabpanel', { name: 'AST Playground & Migrator' });

    // Tab 1: AST Playground & Migrator (Next.js default)
    await page.getByRole('button', { name: 'Migrate & Auto-Fix' }).click();
    await expect(page.getByText(/patch\(es\) applied/)).toBeVisible();
    await expect(playgroundPanel.locator('pre.code-pre')).toContainText("'use client';");
    await expect(playgroundPanel.locator('table tbody tr').first()).toBeVisible();

    // Switch to Svelte and check AST
    await playgroundPanel.getByLabel('Framework').selectOption('svelte');
    await page.getByRole('button', { name: 'Migrate & Auto-Fix' }).click();
    await expect(playgroundPanel.locator('pre.code-pre')).toContainText('$props()');

    // Switch to Kotlin and check AST
    await playgroundPanel.getByLabel('Framework').selectOption('kotlin');
    await page.getByRole('button', { name: 'Check AST' }).click();
    await expect(page.getByText('compose/material2-to-material3')).toBeVisible();

    // Tab 2: Token & Component Registry
    await page.getByRole('tab', { name: 'Token & Component Registry' }).click();
    await expect(page.getByText('primary-500', { exact: true })).toBeVisible();
    await expect(page.getByRole('cell', { name: /Primary interactive action trigger/ })).toBeVisible();

    // Tab 3: Constrained AI Generator
    await page.getByRole('tab', { name: 'Constrained AI Generator' }).click();
    await page.getByRole('button', { name: 'Generate & Guard' }).click();
    await expect(page.getByText(/auto-fix\(es\)/)).toBeVisible();

    // Theme switcher
    await page.getByLabel('Theme').selectOption('dark');
    const colorScheme = await page.evaluate(() => document.documentElement.style.colorScheme);
    expect(colorScheme).toBe('dark');

    expect(errors).toEqual([]);
  });
});
