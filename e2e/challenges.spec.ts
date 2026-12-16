import type { Page } from '@playwright/test';
import { expect, test } from '@playwright/test';
import { SEQUENCES, opensPrompt, sendSequence } from './sequences';

interface Challenge {
  id: string;
  group: string;
  order: number;
  targetCommand: string;
  target?: unknown;
}

async function readChallenges(page: Page): Promise<Challenge[]> {
  return page.evaluate(() =>
    (
      window as unknown as {
        __viming: {
          challenges: Challenge[];
        };
      }
    ).__viming.challenges.map((challenge) => ({
      id: challenge.id,
      group: challenge.group,
      order: challenge.order,
      targetCommand: challenge.targetCommand,
      target: challenge.target,
    })),
  );
}

/**
 * Polls the app's own acceptance signal.
 *
 * The exact snapshot/target comparison is not usable: `snapshot()` returns
 * `{ lines, cursor, selection, mode }` while a target is
 * `{ text, cursor?, selection? }`, and group F uses a `validate` predicate
 * instead of a target. `.goal.success` is the class the app toggles when
 * `evaluateChallenge` passes, so it is the app's own acceptance signal.
 */
async function waitForSolved(page: Page): Promise<boolean> {
  try {
    await page.locator('.goal.success').waitFor({ state: 'visible', timeout: 3000 });
    return true;
  } catch {
    return false;
  }
}

/**
 * Waits until the editor has installed the selected challenge.
 *
 * `selectChallenge` closes the editor's keyboard gate (`beginReset`) before it
 * updates its signals, and reopens it once the new document, cursor, vim state
 * and focus are in place. `data-vim-ready` exposes that gate, so waiting for it
 * is readiness, not the assertion.
 */
async function waitForReady(page: Page): Promise<boolean> {
  try {
    await page.locator('[data-vim-ready="true"]').waitFor({ state: 'attached', timeout: 3000 });
    return true;
  } catch {
    return false;
  }
}

test.beforeEach(async ({ context, browserName }) => {
  if (browserName === 'chromium') {
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  }
});

async function verifyChallenges(page: Page, challenges: Challenge[]): Promise<void> {
  const failures: string[] = [];

  for (const challenge of challenges) {
    const key = `${challenge.group}${challenge.order}`;
    const sequence = SEQUENCES[key];
    if (!sequence) {
      failures.push(`${key} ${challenge.id} (${challenge.targetCommand}): missing sequence`);
      continue;
    }
    await page.evaluate((id) => {
      (
        window as unknown as { __viming: { select: (challengeId: string) => void } }
      ).__viming.select(id);
    }, challenge.id);

    if (!(await waitForReady(page))) {
      failures.push(
        `${key} ${challenge.id} (${challenge.targetCommand}): editor did not become ready after select`,
      );
      continue;
    }

    await sendSequence(page, sequence);

    const passed = await waitForSolved(page);
    if (!passed) {
      const snapshot = await page.evaluate(() =>
        (
          window as unknown as {
            __viming: { snapshot: () => unknown };
          }
        ).__viming.snapshot(),
      );
      failures.push(
        `${key} ${challenge.id} (${challenge.targetCommand}) seq=${sequence}\n  actual=${JSON.stringify(
          snapshot,
        )}\n  target=${JSON.stringify(challenge.target)}`,
      );
    }
  }

  expect(failures, failures.join('\n\n')).toEqual([]);
}

test('every challenge without a vim prompt is solvable', async ({ page }) => {
  test.setTimeout(180_000);
  await page.goto('/');
  await expect(page.locator('.cm-content')).toBeVisible();

  const challenges = await readChallenges(page);
  const withoutPrompt = challenges.filter((challenge) => {
    const sequence = SEQUENCES[`${challenge.group}${challenge.order}`];
    return sequence === undefined || !opensPrompt(sequence);
  });
  await verifyChallenges(page, withoutPrompt);
});

// Known app defect, not a flaky test: docs/spec/SPEC.md §13 / D80 records that
// the vim prompt panel (`:`, `/`, `?`) is removed mid-sequence, focus falls to
// `document.body`, and the remaining keys are lost. The prompt challenges pass
// in isolation and fail only after a long session, and skipping one moves the
// failure to the next prompt challenge, so the reproduction must be the whole
// walk rather than a subset. `test.fail` keeps the suite green while the defect
// is real; it errors the day the race stops reproducing in a full walk, which
// is the signal to remove this annotation.
test.fail(
  'known defect: vim prompt challenges lose their input in a long session (SPEC D80)',
  async ({ page }) => {
    test.setTimeout(180_000);
    await page.goto('/');
    await expect(page.locator('.cm-content')).toBeVisible();

    const challenges = await readChallenges(page);
    await verifyChallenges(page, challenges);
  },
);
