import {
  Component,
  ElementRef,
  OnDestroy,
  computed,
  inject,
  isDevMode,
  signal,
  viewChild,
} from '@angular/core';
import {
  CHALLENGES,
  GROUPS,
  challengesByGroup,
  findChallenge,
  firstChallenge,
  isPlayable,
  neighbours,
  pickRandomChallenge,
  playableChallenges,
} from './core/challenge.registry';
import type {
  ChallengeDefinition,
  GroupId,
  Language,
  ResultsMap,
  Theme,
} from './core/challenge.model';
import { evaluateChallenge } from './core/challenge.validate';
import { formatSeconds, mergeResult } from './core/scoring';
import { buildStats } from './core/stats';
import type { Stats } from './core/stats';
import { StorageService } from './core/storage.service';
import { EditorComponent } from './editor/editor.component';
import type { EditorStateEvent } from './editor/editor.component';
import { LanguageService } from './i18n/language.service';

interface GroupView {
  id: GroupId;
  name: string;
  description: string;
}

@Component({
  selector: 'app-root',
  imports: [EditorComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements OnDestroy {
  protected readonly i18n = inject(LanguageService);
  private readonly storage = inject(StorageService);
  private readonly editor = viewChild(EditorComponent);
  private readonly statsClose = viewChild<ElementRef<HTMLButtonElement>>('statsClose');

  /** Restored when the statistics dialog closes. */
  private statsReturnFocus: HTMLElement | null = null;

  /**
   * Alt-based shortcuts, captured on the document so they work while the
   * editor owns the caret and vim never sees the keystroke. Escape closes the
   * statistics dialog, but stays untouched for vim when it is closed.
   */
  private readonly shortcuts = (event: KeyboardEvent): void => {
    if (event.key === 'Escape' && this.statsOpen()) {
      event.preventDefault();
      event.stopPropagation();
      this.closeStats();
      return;
    }

    // The dialog is modal: navigation and restart stay inert while it is open,
    // and Tab cycles inside it instead of reaching the page behind.
    if (this.statsOpen()) {
      if (event.key === 'Tab') {
        this.trapDialogFocus(event);
        event.stopPropagation();
      }
      return;
    }

    if (!event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;

    const action =
      event.code === 'ArrowLeft'
        ? 'previous'
        : event.code === 'ArrowRight'
          ? 'next'
          : event.code === 'KeyR'
            ? 'restart'
            : null;
    if (!action) return;

    event.preventDefault();
    event.stopPropagation();
    if (!this.current()) return;

    if (action === 'previous') this.previous();
    else if (action === 'next') this.next();
    else this.restart();
  };

  protected readonly results = signal<ResultsMap>({});
  protected readonly current = signal<ChallengeDefinition | null>(null);
  protected readonly event = signal<EditorStateEvent | null>(null);
  protected readonly completed = signal(false);
  protected readonly modeWarning = signal(false);
  protected readonly resetToken = signal(0);
  protected readonly toast = signal('');
  protected readonly storageAvailable = signal(this.storage.storageAvailable);
  protected readonly statsOpen = signal(false);
  protected readonly theme = signal<Theme>('light');

  /** Aggregated from the playable challenges, so stale ids never count. */
  protected readonly stats = computed(() => buildStats(playableChallenges(), this.results()));

  /** Single feedback line above the editor (AC-32). */
  protected readonly statusText = computed(() => {
    if (this.completed()) return this.i18n.t('task.goalDone');
    if (this.modeWarning()) return this.i18n.t('result.notNormal');
    return this.i18n.t('editor.statusIdle');
  });

  protected readonly groups = computed<GroupView[]>(() =>
    GROUPS.map((group) => ({
      id: group,
      name: this.i18n.t(`nav.group.${group}`),
      description: this.i18n.t(`nav.group.${group}.description`),
    })),
  );

  protected readonly currentGroupChallenges = computed<readonly ChallengeDefinition[]>(() => {
    const challenge = this.current();
    return challenge ? challengesByGroup(challenge.group) : [];
  });

  protected readonly neighbours = computed(() => neighbours(this.current()?.id ?? null));

  protected readonly targetText = computed(() => this.current()?.target?.text ?? null);
  protected readonly targetCursor = computed(() => this.current()?.target?.cursor ?? null);

  /**
   * The goal text split at the target cursor, so the preview can draw a caret
   * where the buffer is supposed to end up. Without it the only cue is the
   * `line, col` label, which readers do not parse.
   */
  protected readonly goalPreview = computed<{ before: string; after: string } | null>(() => {
    const text = this.targetText();
    if (text === null) return null;

    const cursor = this.targetCursor();
    if (!cursor) return { before: text, after: '' };

    const lines = text.split('\n');
    let offset = 0;
    for (let line = 0; line < Math.min(cursor.line, lines.length); line += 1) {
      offset += lines[line].length + 1;
    }
    const clamped = Math.max(0, Math.min(offset + cursor.ch, text.length));
    return { before: text.slice(0, clamped), after: text.slice(clamped) };
  });

  protected readonly liveKeystrokes = computed(() => this.event()?.keystrokes ?? 0);
  protected readonly liveSeconds = computed(() => formatSeconds(this.event()?.elapsedMs ?? 0));

  constructor() {
    const settings = this.storage.loadSettings();
    this.theme.set(settings.theme);
    this.results.set(this.storage.loadResults());
    const initial = findChallenge(settings.lastChallengeId) ?? firstChallenge();
    if (initial) this.selectChallenge(initial, false);
    this.applyTheme();

    if (typeof document !== 'undefined') {
      document.addEventListener('keydown', this.shortcuts, true);
    }

    if (isDevMode()) {
      (
        globalThis as unknown as {
          __viming?: {
            challenges: readonly ChallengeDefinition[];
            select: (id: string) => void;
            snapshot: () => unknown;
          };
        }
      ).__viming = {
        challenges: CHALLENGES,
        select: (id: string) => {
          const challenge = findChallenge(id);
          if (challenge) this.selectChallenge(challenge);
        },
        snapshot: () => this.event()?.snapshot ?? null,
      };
    }
  }

  ngOnDestroy(): void {
    if (typeof document !== 'undefined') {
      document.removeEventListener('keydown', this.shortcuts, true);
    }
  }

  protected selectChallenge(challenge: ChallengeDefinition, persist = true): void {
    if (!isPlayable(challenge)) return;
    // Close the editor's keyboard gate before the signals change: the new
    // document is installed by an effect, and keys typed in between would
    // otherwise be applied to the previous document and vim state.
    this.editor()?.beginReset();
    this.current.set(challenge);
    this.event.set(null);
    this.completed.set(false);
    this.modeWarning.set(false);
    this.resetToken.update((token) => token + 1);

    if (persist) {
      this.storage.saveSettings({
        ...this.storage.loadSettings(),
        lastChallengeId: challenge.id,
      });
    }
  }

  protected selectGroup(group: GroupId): void {
    const challenges = challengesByGroup(group).filter(isPlayable);
    const next = challenges.find((challenge) => !this.results()[challenge.id]) ?? challenges[0];
    if (next) this.selectChallenge(next);
  }

  protected next(): void {
    const next = this.neighbours().next;
    if (next) this.selectChallenge(next);
  }

  protected previous(): void {
    const previous = this.neighbours().previous;
    if (previous) this.selectChallenge(previous);
  }

  protected random(): void {
    const challenge = pickRandomChallenge(this.current()?.id ?? null);
    if (challenge) this.selectChallenge(challenge);
  }

  protected restart(): void {
    const challenge = this.current();
    if (!challenge) return;
    this.event.set(null);
    this.completed.set(false);
    this.modeWarning.set(false);
    this.resetToken.update((token) => token + 1);
    setTimeout(() => this.editor()?.focus(), 0);
  }

  protected setLanguage(language: Language): void {
    this.i18n.setLanguage(language);
    setTimeout(() => this.editor()?.focus(), 0);
  }

  protected toggleTheme(): void {
    const next: Theme = this.theme() === 'dark' ? 'light' : 'dark';
    this.theme.set(next);
    this.applyTheme();
    this.storage.saveSettings({ ...this.storage.loadSettings(), theme: next });
    setTimeout(() => this.editor()?.focus(), 0);
  }

  protected resetData(): void {
    this.storage.reset();
    this.results.set({});
    this.i18n.resetToBrowserDefault();
    this.theme.set('light');
    this.applyTheme();
    this.toast.set(this.i18n.t('header.resetDone'));
    this.selectChallenge(firstChallenge() ?? CHALLENGES[0], false);
    setTimeout(() => {
      this.toast.set('');
      this.editor()?.focus();
    }, 3000);
  }

  protected openStats(): void {
    if (this.statsOpen()) return;
    if (typeof document !== 'undefined') {
      this.statsReturnFocus =
        document.activeElement instanceof HTMLElement ? document.activeElement : null;
    }
    this.statsOpen.set(true);
    setTimeout(() => this.statsClose()?.nativeElement.focus(), 0);
  }

  protected closeStats(): void {
    if (!this.statsOpen()) return;
    this.statsOpen.set(false);
    setTimeout(() => {
      const target = this.statsReturnFocus;
      this.statsReturnFocus = null;
      if (target && document.contains(target)) target.focus();
      else this.editor()?.focus();
    }, 0);
  }

  protected averageKeysLabel(stats: Stats): string {
    return stats.averageKeystrokes === null
      ? '—'
      : this.i18n.t('stats.keysValue', { keys: stats.averageKeystrokes.toFixed(1) });
  }

  protected averageSecondsLabel(stats: Stats): string {
    return stats.averageSeconds === null
      ? '—'
      : this.i18n.t('stats.secondsValue', { seconds: stats.averageSeconds.toFixed(1) });
  }

  protected onStateChange(event: EditorStateEvent): void {
    this.event.set(event);
    const challenge = this.current();
    if (!challenge || this.completed() || event.keystrokes === 0) return;

    const evaluation = evaluateChallenge(challenge, event.snapshot);

    if (evaluation.reason === 'mode') {
      // Only nudge when the goal is already reached and the user just needs to
      // leave insert/visual mode; being in insert mode is not a warning by
      // itself.
      const normalModeProbe = evaluateChallenge(challenge, {
        ...event.snapshot,
        mode: 'normal',
      });
      this.modeWarning.set(normalModeProbe.pass);
      return;
    }

    this.modeWarning.set(false);
    if (!evaluation.pass) return;

    this.completed.set(true);
    this.editor()?.freeze();

    const attempt = { keystrokes: event.keystrokes, elapsedMs: event.elapsedMs };
    const best = mergeResult(this.results()[challenge.id], attempt);
    this.results.update((results) => ({ ...results, [challenge.id]: best }));
    this.storage.saveResult(challenge.id, best);
  }

  protected isCompleted(challenge: ChallengeDefinition): boolean {
    return Boolean(this.results()[challenge.id]);
  }

  protected challengeTitle(challenge: ChallengeDefinition): string {
    return this.i18n.t(challenge.titleKey);
  }

  private dialogFocusables(): HTMLElement[] {
    if (typeof document === 'undefined') return [];
    const dialog = document.querySelector<HTMLElement>('.stats-dialog');
    if (!dialog) return [];
    return Array.from(
      dialog.querySelectorAll<HTMLElement>(
        'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
      ),
    );
  }

  /** Keep Tab and Shift+Tab cycling between the first and last dialog focusable. */
  private trapDialogFocus(event: KeyboardEvent): void {
    const focusables = this.dialogFocusables();
    if (focusables.length === 0) return;

    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    const active = document.activeElement as HTMLElement | null;
    const outside = !active || !focusables.includes(active);

    if (event.shiftKey) {
      if (outside || active === first) {
        event.preventDefault();
        last.focus();
      }
      return;
    }

    if (outside || active === last) {
      event.preventDefault();
      first.focus();
    }
  }

  private applyTheme(): void {
    if (typeof document === 'undefined') return;
    const theme = this.theme();
    document.documentElement.dataset['theme'] = theme;
    document.documentElement.style.colorScheme = theme;
  }
}
