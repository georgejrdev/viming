import { expect, test } from '@playwright/test';

const SETTINGS_KEY = 'viming:v1:settings';

test.beforeEach(async ({ page }) => {
  // Clear storage on the first load of a test only; a reload must keep the
  // theme written by the previous step.
  await page.addInitScript(() => {
    if (!window.sessionStorage.getItem('e2e-cleared')) {
      window.localStorage.clear();
      window.sessionStorage.setItem('e2e-cleared', '1');
    }
  });
});

test('loads, focuses the editor and completes the first challenge', async ({ page }) => {
  await page.goto('/');

  const editor = page.locator('.cm-content');
  await expect(editor).toBeVisible();
  await expect(editor).toBeFocused();
  await expect(page.locator('.goal-inner')).toContainText('abcdef');

  // The goal preview marks the target cursor; the `line, col` label alone is
  // too easy to miss.
  await expect(page.locator('.goal-caret')).toHaveCount(1);
  await expect(page.locator('.goal')).not.toHaveClass(/success/);

  await page.keyboard.press('h');

  await expect(page.locator('.goal')).toHaveClass(/success/);
  await expect(page.locator('.status')).toContainText(/complete|concluído/i);
  await expect(page.locator('.challenge-item.done')).toHaveCount(1);
});

test('keeps navigation above the editor and every group readable', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.cm-content')).toBeVisible();

  // Order inside the stage: goal panel, prev/restart/next, status, editor.
  const order = await page
    .locator('.stage > *')
    .evaluateAll((nodes) => nodes.map((node) => node.className));
  expect(order[0]).toContain('stage-title');
  expect(order[1]).toContain('subtitle');
  expect(order[2]).toContain('bar');
  expect(order[3]).toContain('goal');
  expect(order[4]).toContain('stage-nav');
  expect(order[5]).toContain('status');
  expect(order[6]).toContain('editor-frame');

  // No group may clip its own content.
  const clipped = await page
    .locator('.group')
    .evaluateAll(
      (nodes) => nodes.filter((node) => node.scrollHeight > node.clientHeight + 1).length,
    );
  expect(clipped).toBe(0);

  // The six group tiles stay readable at the design size.
  const tiles = await page
    .locator('.group-tile')
    .evaluateAll((nodes) => nodes.map((node) => node.getBoundingClientRect().height));
  expect(tiles).toHaveLength(6);
  expect(tiles.every((height) => height >= 80)).toBe(true);
});

test('keeps the language when switching challenges', async ({ page }) => {
  await page.goto('/');

  await page.getByRole('button', { name: 'PT-BR' }).click();
  await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR');
  await expect(page.locator('h1')).toHaveText('Grupo A');
  await expect(page.locator('.subtitle')).toContainText('Exercício: h');
  await expect(page.locator('.sidebar')).toContainText('Fundamentos');

  await page.getByRole('button', { name: /Próximo/ }).click();
  await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR');
  await expect(page.locator('.cm-content')).toBeFocused();
});

test('shows and honours the navigation shortcuts', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.goal-inner')).toContainText('abcdef');

  const nav = page.locator('.stage-nav');
  await expect(nav.locator('button')).toHaveText(['ALT + ←', 'ALT + R', 'ALT + →']);
  await expect(nav.locator('button').first()).toHaveAttribute('aria-keyshortcuts', 'Alt+ArrowLeft');

  await page.keyboard.press('Alt+ArrowRight');
  await expect(page.locator('.goal-inner')).toContainText('alpha');

  await page.keyboard.press('Alt+ArrowLeft');
  await expect(page.locator('.goal-inner')).toContainText('abcdef');
  await expect(page.locator('.cm-content')).toBeFocused();

  // Completing and then restarting must clear the result state.
  await page.keyboard.press('h');
  await expect(page.locator('.goal')).toHaveClass(/success/);

  await page.keyboard.press('Alt+r');
  await expect(page.locator('.goal')).not.toHaveClass(/success/);
  await expect(page.locator('.goal-inner')).toContainText('abcdef');
});

test('has no brand, three result cards and no removed badges (AC-27/AC-28)', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.cm-content')).toBeVisible();

  // Topbar: no brand and four controls in the design order.
  await expect(page.locator('.brand, .brand-mark, .logo')).toHaveCount(0);
  const controls = page.locator('.topbar-actions > *');
  await expect(controls).toHaveCount(4);
  await expect(controls.nth(0)).toHaveClass(/stats-button/);
  await expect(controls.nth(1)).toHaveClass(/reset-button/);
  await expect(controls.nth(2)).toHaveClass(/lang-switch/);
  await expect(controls.nth(3)).toHaveClass(/theme-toggle/);

  // Results: exactly three cards, no delta / best / attempts / badge.
  await expect(page.locator('.result-card')).toHaveCount(3);
  await expect(page.locator('.result-card').nth(0)).toContainText('Keystrokes');
  await expect(page.locator('.result-card').nth(1)).toContainText('Time');
  await expect(page.locator('.result-card').nth(2)).toContainText('Par');
  await expect(
    page.locator('.pass-badge, .badge, .hint, .task-copy, .editor-help, .goal-help'),
  ).toHaveCount(0);
  await expect(page.locator('.results')).not.toContainText(/vs par|attempts/i);
});

test('lists six groups without counters and marks the current item (AC-29)', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.cm-content')).toBeVisible();

  await expect(page.locator('.group')).toHaveCount(6);
  await expect(page.locator('.group-tile')).toHaveText(['A', 'B', 'C', 'D', 'E', 'F']);
  await expect(page.locator('.sidebar')).not.toContainText(/\d+\/\d+/);

  const current = page.locator('.challenge-item.current');
  await expect(current).toHaveCount(1);
  await expect(current).toHaveAttribute('aria-current', 'true');
  await expect(current.locator('.dot')).toHaveCount(5);
});

test('shows the redesigned statistics dialog (AC-30)', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('h');
  await expect(page.locator('.goal')).toHaveClass(/success/);

  await page.getByRole('button', { name: 'Statistics' }).click();

  const dialog = page.getByRole('dialog', { name: 'Statistics' });
  await expect(dialog).toBeVisible();
  await expect(dialog.locator('.stats-percent')).toHaveText(/\d+%/);
  await expect(dialog.locator('.stats-count')).toContainText(/of \d+ challenges/);
  await expect(dialog.locator('.stats-card')).toHaveCount(3);
  await expect(dialog.locator('.group-stat')).toHaveCount(6);
  await expect(dialog).not.toContainText('Completed');
  await expect(dialog.locator('.stats-empty, .stats-highlight')).toHaveCount(0);
});

test('closes the dialog with the close button and Escape, restoring focus (AC-31)', async ({
  page,
}) => {
  await page.goto('/');
  await expect(page.locator('.cm-content')).toBeVisible();

  const trigger = page.getByRole('button', { name: 'Statistics' });
  await trigger.focus();
  await trigger.click();

  const dialog = page.getByRole('dialog', { name: 'Statistics' });
  await expect(dialog).toBeVisible();
  await expect(page.locator('.dialog-close')).toBeFocused();

  await page.locator('.dialog-close').click();
  await expect(dialog).toHaveCount(0);
  await expect(trigger).toBeFocused();

  await trigger.click();
  await expect(dialog).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(dialog).toHaveCount(0);
  await expect(trigger).toBeFocused();
});

test('persists the theme across a reload (AC-26)', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');

  const toggle = page.getByRole('button', { name: 'Toggle theme' });
  await expect(toggle).toHaveAttribute('aria-pressed', 'false');

  await toggle.click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await expect(toggle).toHaveAttribute('aria-pressed', 'true');

  const settings = await page.evaluate(
    (key) => JSON.parse(window.localStorage.getItem(key) ?? '{}'),
    SETTINGS_KEY,
  );
  expect(settings.theme).toBe('dark');

  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await expect(page.getByRole('button', { name: 'Toggle theme' })).toHaveAttribute(
    'aria-pressed',
    'true',
  );

  await page.getByRole('button', { name: 'Toggle theme' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  const after = await page.evaluate(
    (key) => JSON.parse(window.localStorage.getItem(key) ?? '{}'),
    SETTINGS_KEY,
  );
  expect(after.theme).toBe('light');
});

test('does not request remote fonts (AC-33)', async ({ page }) => {
  const remoteFonts: string[] = [];
  page.on('request', (request) => {
    const url = request.url();
    if (/fonts\.(gstatic|googleapis)\.com/.test(url)) remoteFonts.push(url);
  });

  await page.goto('/');
  await page.waitForLoadState('networkidle');
  await expect(page.locator('.cm-content')).toBeVisible();

  expect(remoteFonts).toEqual([]);
});

test('lays out the three columns at 1280 and the band below the editor at 1024 (AC-34)', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 832 });
  await page.goto('/');
  await expect(page.locator('.cm-content')).toBeVisible();

  const topbar = await page.locator('.topbar').boundingBox();
  const sidebar = await page.locator('.sidebar').boundingBox();
  const stage = await page.locator('.stage').boundingBox();
  const results = await page.locator('.results').boundingBox();

  expect(topbar?.height).toBe(64);
  expect(Math.round(sidebar?.width ?? 0)).toBe(320);
  expect(Math.round(stage?.width ?? 0)).toBe(640);
  expect(Math.round(results?.width ?? 0)).toBe(320);
  // The three columns sit side by side, not stacked.
  expect(sidebar!.x).toBeLessThan(stage!.x);
  expect(stage!.x).toBeLessThan(results!.x);

  await page.setViewportSize({ width: 1024, height: 700 });
  await page.goto('/');
  await expect(page.locator('.cm-content')).toBeVisible();

  const editorBox = await page.locator('.editor-frame').boundingBox();
  const cards = page.locator('.result-card');
  await expect(cards).toHaveCount(3);

  const boxes = await cards.evaluateAll((nodes) =>
    nodes.map((node) => {
      const rect = node.getBoundingClientRect();
      return { x: rect.x, y: rect.y, width: rect.width };
    }),
  );
  expect(boxes.every((box) => box.width > 0)).toBe(true);
  // One horizontal band: all cards share the same row under the editor.
  expect(new Set(boxes.map((box) => Math.round(box.y))).size).toBe(1);
  expect(boxes[0].y).toBeGreaterThan(editorBox!.y + editorBox!.height);
  await expect(page.locator('.stage-nav')).toBeVisible();
  await expect(page.locator('.group')).toHaveCount(6);
  for (let index = 0; index < 6; index += 1) {
    await expect(page.locator('.group').nth(index)).toBeVisible();
  }
});

test('stacks the columns below 1024 (AC-34)', async ({ page }) => {
  await page.setViewportSize({ width: 900, height: 800 });
  await page.goto('/');
  await expect(page.locator('.cm-content')).toBeVisible();

  const sidebar = await page.locator('.sidebar').boundingBox();
  const stage = await page.locator('.stage').boundingBox();
  const results = await page.locator('.results').boundingBox();

  expect(sidebar!.y).toBeLessThan(stage!.y);
  expect(stage!.y).toBeLessThan(results!.y);
  // Full-width stacked columns.
  expect(Math.round(sidebar?.width ?? 0)).toBe(900);
  expect(Math.round(stage?.width ?? 0)).toBe(900);
  expect(Math.round(results?.width ?? 0)).toBe(900);
});

test('fits action buttons to their text with 12px lateral padding (AC-36)', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'PT-BR' }).click();
  await expect(page.locator('.cm-content')).toBeVisible();

  const topbar = await page.locator('.topbar button').evaluateAll((nodes) =>
    nodes.map((node) => {
      const style = getComputedStyle(node);
      return {
        overflow: node.scrollWidth > node.clientWidth + 1,
        paddingLeft: style.paddingLeft,
        paddingRight: style.paddingRight,
        height: Math.round(node.getBoundingClientRect().height),
      };
    }),
  );
  expect(topbar.every((item) => !item.overflow)).toBe(true);
  expect(topbar.every((item) => item.height === 24)).toBe(true);

  const textButtons = await page
    .locator('.topbar .stats-button, .topbar .reset-button, .lang-option')
    .evaluateAll((nodes) =>
      nodes.map((node) => {
        const style = getComputedStyle(node);
        return { paddingLeft: style.paddingLeft, paddingRight: style.paddingRight };
      }),
    );
  expect(
    textButtons.every((item) => item.paddingLeft === '12px' && item.paddingRight === '12px'),
  ).toBe(true);

  const others = await page.locator('.random, .stage-nav button').evaluateAll((nodes) =>
    nodes.map((node) => {
      const style = getComputedStyle(node);
      return {
        height: Math.round(node.getBoundingClientRect().height),
        paddingLeft: style.paddingLeft,
        paddingRight: style.paddingRight,
        overflow: node.scrollWidth > node.clientWidth + 1,
      };
    }),
  );
  expect(others.map((item) => item.height)).toEqual([48, 32, 32, 32]);
  expect(
    others.every(
      (item) => item.paddingLeft === '12px' && item.paddingRight === '12px' && !item.overflow,
    ),
  ).toBe(true);
});

test('wraps the challenge bar instead of clipping it (AC-37)', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto('/');

  const bar = page.locator('.bar');
  await expect(bar).toContainText('Challenge:');
  const metrics = await bar.evaluate((node) => {
    const range = document.createRange();
    range.selectNodeContents(node);
    const title = document.querySelector('.stage-title')!.getBoundingClientRect();
    return {
      height: node.getBoundingClientRect().height,
      clientHeight: node.clientHeight,
      scrollHeight: node.scrollHeight,
      whiteSpace: getComputedStyle(node).whiteSpace,
      textLeft: range.getBoundingClientRect().left,
      titleLeft: title.left,
    };
  });

  expect(metrics.height).toBeGreaterThan(37);
  expect(metrics.whiteSpace).not.toBe('nowrap');
  expect(metrics.scrollHeight).toBeLessThanOrEqual(metrics.clientHeight + 1);
  expect(Math.abs(metrics.textLeft - metrics.titleLeft)).toBeLessThan(1);
});

test('sizes the editor to the exercise, capped at 300px (AC-38)', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.cm-content')).toBeVisible();

  const oneLine = await page.locator('.editor-frame').boundingBox();
  expect(oneLine!.height).toBeLessThan(300);
  expect(oneLine!.height).toBeGreaterThan(40);

  await page.keyboard.press('Alt+ArrowRight');
  await expect(page.locator('.goal-inner')).toContainText('alpha');
  await expect
    .poll(async () => (await page.locator('.editor-frame').boundingBox())?.height ?? 0)
    .toBeGreaterThan(oneLine!.height);

  const threeLines = await page.locator('.editor-frame').boundingBox();
  expect(threeLines!.height).toBeLessThanOrEqual(300);
  const scroller = await page
    .locator('.cm-scroller')
    .evaluate((node) => getComputedStyle(node).maxHeight);
  expect(scroller).toBe('278px');
});

test('colors result cards with the Figma gap and keeps column divider (AC-39)', async ({
  page,
}) => {
  await page.goto('/');
  await expect(page.locator('.cm-content')).toBeVisible();

  const cards = page.locator('.result-card');
  await expect(cards).toHaveCount(3);
  const styles = await cards.evaluateAll((nodes) =>
    nodes.map((node) => {
      const style = getComputedStyle(node);
      const rect = node.getBoundingClientRect();
      return {
        background: style.backgroundColor,
        borderTop: style.borderTopWidth,
        borderLeft: style.borderLeftWidth,
        borderRight: style.borderRightWidth,
        borderBottom: style.borderBottomWidth,
        top: rect.top,
        bottom: rect.bottom,
      };
    }),
  );

  expect(styles[0].background).toBe('rgb(177, 200, 178)');
  expect(styles[1].background).toBe('rgb(177, 200, 200)');
  expect(styles[2].background).toBe('rgb(182, 177, 200)');
  for (const card of styles) {
    expect(card).toMatchObject({
      borderTop: '0px',
      borderLeft: '0px',
      borderRight: '0px',
      borderBottom: '0px',
    });
  }
  expect(Math.round(styles[1].top - styles[0].bottom)).toBe(8);
  expect(Math.round(styles[2].top - styles[1].bottom)).toBe(8);

  const divider = await page
    .locator('.results')
    .evaluate((node) => getComputedStyle(node).boxShadow);
  expect(divider).toContain('inset');
  expect(divider).not.toBe('none');

  const groupPanelBorder = await page
    .locator('.group-panel')
    .first()
    .evaluate((node) => {
      const style = getComputedStyle(node);
      return {
        top: style.borderTopWidth,
        right: style.borderRightWidth,
        bottom: style.borderBottomWidth,
        left: style.borderLeftWidth,
      };
    });
  expect(groupPanelBorder).toEqual({ top: '0px', right: '0px', bottom: '0px', left: '1px' });
});

test('styles the language switch per theme (AC-40)', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'PT-BR' }).click();

  const read = () =>
    page.locator('.lang-option').evaluateAll((nodes) =>
      nodes.map((node) => {
        const style = getComputedStyle(node);
        const rect = node.getBoundingClientRect();
        return {
          active: node.classList.contains('active'),
          background: style.backgroundColor,
          color: style.color,
          borderWidth: style.borderTopWidth,
          boxShadow: style.boxShadow,
          width: rect.width,
          height: rect.height,
        };
      }),
    );

  const assertSameSize = (items: Awaited<ReturnType<typeof read>>) => {
    expect(items.every((item) => item.height === 24)).toBe(true);
    expect(items.every((item) => Math.abs(item.width - items[0].width) < 0.5)).toBe(true);
  };

  const light = await read();
  assertSameSize(light);
  expect(light.find((item) => item.active)).toMatchObject({
    background: 'rgb(175, 175, 175)',
    color: 'rgb(0, 0, 0)',
    borderWidth: '0px',
  });
  expect(light.find((item) => item.active)?.boxShadow).toContain('inset');
  expect(light.find((item) => item.active)?.boxShadow).toContain('rgb(0, 0, 0)');
  expect(light.find((item) => !item.active)).toMatchObject({
    background: 'rgb(217, 217, 217)',
    color: 'rgb(0, 0, 0)',
    borderWidth: '0px',
    boxShadow: 'none',
  });

  await page.locator('.theme-toggle').click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');

  const barBackground = await page
    .locator('.bar')
    .evaluate((node) => getComputedStyle(node).backgroundColor);
  expect(barBackground).toBe('rgba(0, 0, 0, 0)');

  const dark = await read();
  assertSameSize(dark);
  expect(dark.find((item) => item.active)).toMatchObject({
    background: 'rgb(0, 0, 0)',
    color: 'rgb(255, 255, 255)',
    borderWidth: '0px',
  });
  expect(dark.find((item) => item.active)?.boxShadow).toContain('inset');
  expect(dark.find((item) => item.active)?.boxShadow).toContain('rgb(255, 255, 255)');
  expect(dark.find((item) => !item.active)).toMatchObject({
    background: 'rgb(51, 51, 51)',
    color: 'rgb(255, 255, 255)',
    borderWidth: '0px',
    boxShadow: 'none',
  });

  await page.getByRole('button', { name: 'EN', exact: true }).click();
  const switched = await read();
  assertSameSize(switched);
  expect(switched.find((item) => item.active)?.background).toBe('rgb(0, 0, 0)');
});

test('fits the viewport and scrolls the columns internally (AC-42)', async ({ page }) => {
  for (const [width, height] of [
    [1280, 832],
    [1024, 700],
  ]) {
    await page.setViewportSize({ width, height });
    await page.goto('/');
    await expect(page.locator('.cm-content')).toBeVisible();

    const doc = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      scrollHeight: document.documentElement.scrollHeight,
      innerWidth: window.innerWidth,
      innerHeight: window.innerHeight,
    }));
    expect(doc.scrollWidth).toBeLessThanOrEqual(doc.innerWidth);
    expect(doc.scrollHeight).toBeLessThanOrEqual(doc.innerHeight);

    const sidebar = page.locator('.sidebar');
    const metrics = await sidebar.evaluate((node) => {
      const rect = node.getBoundingClientRect();
      return {
        bottom: rect.bottom,
        overflowY: getComputedStyle(node).overflowY,
        scrollHeight: node.scrollHeight,
        clientHeight: node.clientHeight,
      };
    });
    expect(metrics.bottom).toBeLessThanOrEqual(height);
    expect(metrics.overflowY).toBe('auto');
    expect(metrics.scrollHeight).toBeGreaterThan(metrics.clientHeight);

    await sidebar.evaluate((node) => {
      node.scrollTop = node.scrollHeight;
    });
    const lastGroup = await page.locator('.group').last().boundingBox();
    expect(lastGroup!.y + lastGroup!.height).toBeLessThanOrEqual(height);
  }

  // Below 1024 the stacked layout scrolls as a whole inside the viewport.
  await page.setViewportSize({ width: 900, height: 800 });
  await page.goto('/');
  await expect(page.locator('.cm-content')).toBeVisible();

  const stacked = await page.evaluate(() => {
    const layout = document.querySelector('.layout')!;
    return {
      docScrollHeight: document.documentElement.scrollHeight,
      innerHeight: window.innerHeight,
      overflowY: getComputedStyle(layout).overflowY,
      scrollHeight: layout.scrollHeight,
      clientHeight: layout.clientHeight,
    };
  });
  expect(stacked.docScrollHeight).toBeLessThanOrEqual(stacked.innerHeight);
  expect(stacked.overflowY).toBe('auto');
  expect(stacked.scrollHeight).toBeGreaterThan(stacked.clientHeight);

  await page.locator('.layout').evaluate((node) => {
    node.scrollTop = node.scrollHeight;
  });
  const results = await page.locator('.results').boundingBox();
  expect(results!.y + results!.height).toBeLessThanOrEqual(801);
});
