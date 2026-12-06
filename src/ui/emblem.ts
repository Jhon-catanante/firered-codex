import { emblemRadii } from '@/domain/emblem';
import type { Stats } from '@/types';

const C = 50;
const R = 42;

const vertex = (i: number, r: number): string => {
  const a = -Math.PI / 2 + (i * Math.PI) / 3;
  return `${(C + R * r * Math.cos(a)).toFixed(1)},${(C + R * r * Math.sin(a)).toFixed(1)}`;
};

/**
 * Emblema original de cada Pokémon: um cristal hexagonal cujos vértices são os status base.
 * Desenhado em branco translúcido para funcionar sobre a cor de qualquer tipo.
 */
export function statEmblem(stats: Stats, extraClass = ''): string {
  const radii = emblemRadii(stats);
  const outer = radii.map((r, i) => vertex(i, r)).join(' ');
  const core = radii.map((r, i) => vertex(i, r * 0.38)).join(' ');
  const limit = radii.map((_, i) => vertex(i, 1)).join(' ');
  const facets = radii
    .map((r, i) => {
      const [x, y] = vertex(i, r).split(',');
      return `<line x1="${C}" y1="${C}" x2="${x}" y2="${y}"/>`;
    })
    .join('');
  const dots = radii
    .map((r, i) => {
      const [x, y] = vertex(i, r).split(',');
      return `<circle cx="${x}" cy="${y}" r="2.2"/>`;
    })
    .join('');
  return `<svg class="stat-emblem${extraClass ? ` ${extraClass}` : ''}" viewBox="0 0 100 100" aria-hidden="true">
    <polygon class="se-limit" points="${limit}"/>
    <polygon class="se-shape" points="${outer}"/>
    <g class="se-facets">${facets}</g>
    <polygon class="se-core" points="${core}"/>
    <g class="se-dots">${dots}</g>
  </svg>`;
}
