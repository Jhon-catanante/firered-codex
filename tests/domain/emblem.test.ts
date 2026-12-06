import { describe, expect, it } from 'vitest';
import { POKEMON_IDS, getPokemon } from '@/data';
import { EMBLEM_MIN_RADIUS, emblemRadii, statRole } from '@/domain/emblem';

const byName = (name: string) => {
  const id = POKEMON_IDS.find((i) => getPokemon(i).name === name);
  if (!id) throw new Error(`Pokémon não encontrado: ${name}`);
  return getPokemon(id);
};

describe('emblemRadii', () => {
  it('gera seis raios entre o mínimo e 1', () => {
    for (const id of POKEMON_IDS) {
      const r = emblemRadii(getPokemon(id).baseStats);
      expect(r).toHaveLength(6);
      for (const v of r) {
        expect(v).toBeGreaterThanOrEqual(EMBLEM_MIN_RADIUS);
        expect(v).toBeLessThanOrEqual(1);
      }
    }
  });

  it('uma evolução desenha o emblema maior que a forma anterior', () => {
    const sum = (n: string) => emblemRadii(byName(n).baseStats).reduce((a, b) => a + b, 0);
    expect(sum('Ivysaur')).toBeGreaterThan(sum('Bulbasaur'));
    expect(sum('Venusaur')).toBeGreaterThan(sum('Ivysaur'));
  });

  it('satura status acima da escala (HP 250 de Chansey)', () => {
    expect(emblemRadii(byName('Chansey').baseStats)[0]).toBe(1);
  });
});

describe('statRole', () => {
  it.each([
    ['Machamp', 'physical'],
    ['Alakazam', 'special'],
    ['Venusaur', 'special'],
    ['Jolteon', 'fast'],
    ['Chansey', 'bulky'],
    ['Shuckle', 'bulky'],
    ['Mew', 'balanced'],
  ] as const)('%s é %s', (name, role) => {
    expect(statRole(byName(name).baseStats)).toBe(role);
  });
});
