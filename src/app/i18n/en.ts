import { COMMAND_CATALOG } from '../core/command.catalog';

/** Command titles are language-neutral, so both dictionaries share them. */
const commandTitles = Object.fromEntries(
  COMMAND_CATALOG.map((command) => [`title.cmd.${command.key}`, command.label]),
);

export const en = {
  ...commandTitles,

  'header.language': 'Language',
  'header.reset': 'Reset data',
  'header.resetDone': 'Saved data cleared.',
  'header.stats': 'Statistics',
  'header.theme': 'Toggle theme',

  'stats.title': 'Statistics',
  'stats.close': 'Close statistics',
  'stats.progress': '{done} of {total} challenges',
  'stats.attempts': 'Attempts',
  'stats.averageKeystrokes': 'Average keys',
  'stats.averageSeconds': 'Average time',
  'stats.byGroup': 'Progress by group',
  'stats.keysValue': '{keys} keys',
  'stats.secondsValue': '{seconds}s',
  'stats.source': 'Source code',

  'nav.groups': 'Groups',
  'nav.group.A': 'Fundamentals',
  'nav.group.B': 'Operators and text objects',
  'nav.group.C': 'Search and jumps',
  'nav.group.D': 'Visual mode and registers',
  'nav.group.E': 'Macros and marks',
  'nav.group.F': 'Ex commands',
  'nav.group.A.description': 'Motions, insertions and the everyday edits.',
  'nav.group.B.description': 'Operators, text objects and line operations.',
  'nav.group.C.description': 'Searches, character jumps and viewport motions.',
  'nav.group.D.description': 'Selections, visual mode and registers.',
  'nav.group.E.description': 'Record, replay and jump to marks.',
  'nav.group.F.description': 'Substitute, move, copy and run normal commands.',
  'nav.random': 'Random challenge',
  'nav.prev': 'Previous',
  'nav.next': 'Next',
  'nav.restart': 'Restart challenge',
  'nav.completed': 'Completed',

  'task.bar': 'Challenge: {instruction}',
  'task.exercise': 'Exercise: {title}',
  'task.goal': 'Goal',
  'task.goalLabel': 'Goal (line {line}, col {col})',
  'task.goalDone': 'Goal reached. Challenge complete.',
  'task.reachGoal': 'Edit the buffer with Vim keys until it matches the goal.',

  'editor.buffer': 'Buffer',
  'editor.statusIdle': 'Edit the input below to complete the challenge',

  'result.title': 'Results',
  'result.notNormal': 'Goal reached, but finish with Esc to complete in normal mode.',
  'result.keystrokes': 'Keystrokes',
  'result.time': 'Time',
  'result.par': 'Par',

  'common.group': 'Group',
  'common.challenge': 'Challenge',
  'common.storageUnavailable':
    'Local storage is unavailable; progress will last only for this session.',
};

export type Dictionary = Record<string, string>;
