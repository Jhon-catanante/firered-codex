import { getPokemon } from '@/data';
import { AVAILABILITY_LABEL, type Availability } from '@/domain/availability';
import { STAT_ROLE_LABEL, statRole } from '@/domain/emblem';
import { esc, pad3 } from '@/ui/dom';
import { typeEnvironment } from '@/ui/type-environment';
import { statEmblem } from '@/ui/emblem';
import { typeChips, typeColorVars } from '@/ui/type-chip';

/** Card da Pokédex: emblema gerado pelos status sobre a arte do tipo, perfil e disponibilidade. */
export function pokemonCard(
  id: number,
  index: number,
  statLine: string,
  avail: Availability,
): string {
  const p = getPokemon(id);
  const label = AVAILABILITY_LABEL[avail];
  const role = STAT_ROLE_LABEL[statRole(p.baseStats)];
  return `<button class="card" data-p="${id}" style="--i:${Math.min(index, 24)};${typeColorVars(p.types)}" aria-label="${esc(p.name)}, número ${id}">
    <span class="art"><span class="no">#${pad3(id)}</span>${p.legendary ? '<span class="leg">Lendário</span>' : ''}${typeEnvironment(p.types[0] ?? 'normal')}<span class="emb">${statEmblem(p.baseStats)}</span></span>
    <span class="body"><span class="nm">${esc(p.name)}</span><span class="tys">${typeChips(p.types)}</span>
    <span class="role">${role}</span>
    <span class="meta"><span>${statLine}</span><span class="badge ${label.tone}">${label.text}</span></span></span>
  </button>`;
}
