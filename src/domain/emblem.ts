import type { StatKey, Stats } from '@/types';

/**
 * Ordem dos vértices do emblema, no sentido horário a partir do topo.
 * Ataque e Atq. Esp. ficam em lados opostos para o formato revelar o perfil ofensivo.
 */
export const EMBLEM_ORDER: readonly StatKey[] = ['hp', 'atk', 'def', 'spe', 'spd', 'spa'];

/** Status que preenche o raio inteiro. Valores acima saturam no limite. */
export const EMBLEM_SCALE = 130;

/** Raio mínimo, para que status muito baixos ainda desenhem um vértice visível. */
export const EMBLEM_MIN_RADIUS = 0.18;

/**
 * Raio relativo (de EMBLEM_MIN_RADIUS a 1) de cada vértice, na ordem de EMBLEM_ORDER.
 * Usa raiz quadrada para que a área percebida acompanhe o status, e escala absoluta para que
 * uma evolução desenhe o mesmo formato maior que a forma anterior.
 */
export function emblemRadii(stats: Stats): number[] {
  return EMBLEM_ORDER.map((k) =>
    Math.min(1, Math.max(EMBLEM_MIN_RADIUS, Math.sqrt(stats[k] / EMBLEM_SCALE))),
  );
}

export type StatRole = 'physical' | 'special' | 'fast' | 'bulky' | 'balanced';

export const STAT_ROLE_LABEL: Record<StatRole, string> = {
  physical: 'Atacante físico',
  special: 'Atacante especial',
  fast: 'Veloz',
  bulky: 'Defensivo',
  balanced: 'Equilibrado',
};

/** Diferença mínima entre Ataque e Atq. Esp. para o perfil deixar de ser misto. */
const OFFENSE_GAP = 15;
/** Quanto a média defensiva precisa superar o melhor ataque para o perfil ser defensivo. */
const BULK_GAP = 10;
/** Velocidade mínima para o perfil veloz. */
const FAST_MIN = 100;

/**
 * Perfil resumido a partir dos status base, na ordem de prioridade:
 * veloz, defensivo, atacante físico, atacante especial e equilibrado.
 */
export function statRole(s: Stats): StatRole {
  const offense = Math.max(s.atk, s.spa);
  const bulk = (s.hp + s.def + s.spd) / 3;
  if (s.spe >= FAST_MIN && s.spe > offense) return 'fast';
  if (bulk >= offense + BULK_GAP) return 'bulky';
  if (s.atk >= s.spa + OFFENSE_GAP) return 'physical';
  if (s.spa >= s.atk + OFFENSE_GAP) return 'special';
  return 'balanced';
}
