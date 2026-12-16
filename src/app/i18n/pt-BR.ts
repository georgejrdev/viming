import { COMMAND_CATALOG } from '../core/command.catalog';
import type { Dictionary } from './en';

/** Command titles are language-neutral, so both dictionaries share them. */
const commandTitles = Object.fromEntries(
  COMMAND_CATALOG.map((command) => [`title.cmd.${command.key}`, command.label]),
);

export const ptBR = {
  ...commandTitles,

  'header.language': 'Idioma',
  'header.reset': 'Limpar dados',
  'header.resetDone': 'Dados salvos apagados.',
  'header.stats': 'Estatísticas',
  'header.theme': 'Alternar tema',

  'stats.title': 'Estatísticas',
  'stats.close': 'Fechar estatísticas',
  'stats.progress': '{done} de {total} desafios',
  'stats.attempts': 'Tentativas',
  'stats.averageKeystrokes': 'Média de teclas',
  'stats.averageSeconds': 'Tempo médio',
  'stats.byGroup': 'Progresso por grupo',
  'stats.keysValue': '{keys} teclas',
  'stats.secondsValue': '{seconds}s',
  'stats.source': 'Código-fonte',

  'nav.groups': 'Grupos',
  'nav.group.A': 'Fundamentos',
  'nav.group.B': 'Operadores e text objects',
  'nav.group.C': 'Busca e saltos',
  'nav.group.D': 'Modo visual e registradores',
  'nav.group.E': 'Macros e marks',
  'nav.group.F': 'Comandos Ex',
  'nav.group.A.description': 'Motions, inserções e edições do dia a dia.',
  'nav.group.B.description': 'Operadores, text objects e operações de linha.',
  'nav.group.C.description': 'Buscas, saltos por caractere e motions de tela.',
  'nav.group.D.description': 'Seleções, modo visual e registradores.',
  'nav.group.E.description': 'Grave, reproduza e salte para marks.',
  'nav.group.F.description': 'Substitua, mova, copie e execute comandos normais.',
  'nav.random': 'Desafio aleatório',
  'nav.prev': 'Anterior',
  'nav.next': 'Próximo',
  'nav.restart': 'Reiniciar desafio',
  'nav.completed': 'Concluído',

  'task.bar': 'Desafio: {instruction}',
  'task.exercise': 'Exercício: {title}',
  'task.goal': 'Objetivo',
  'task.goalLabel': 'Objetivo (line {line}, col {col})',
  'task.goalDone': 'Objetivo atingido. Desafio concluído.',
  'task.reachGoal': 'Edite o buffer com teclas do Vim até ele ficar igual ao objetivo.',

  'editor.buffer': 'Buffer',
  'editor.statusIdle': 'Edite a entrada abaixo para completar o desafio',

  'result.title': 'Resultados',
  'result.notNormal': 'Objetivo atingido, mas termine com Esc para concluir em modo normal.',
  'result.keystrokes': 'Teclas',
  'result.time': 'Tempo',
  'result.par': 'Par',

  'common.group': 'Grupo',
  'common.challenge': 'Desafio',
  'common.storageUnavailable':
    'O armazenamento local não está disponível; o progresso dura apenas esta sessão.',
} satisfies Dictionary;
