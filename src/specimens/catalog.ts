import type { Group } from 'three';
import { MODEL_SPECS } from '../model-catalog.js';
import { prepareSpecimen } from './animation.ts';

type Builder = (focus?: string) => Group;
const factories: Record<string, () => Promise<{default: Builder}>> = {
  '01': () => import('./builders/01.ts'),
  '02': () => import('./builders/02.ts'),
  '03': () => import('./builders/03.ts'),
  '04': () => import('./builders/04.ts'),
  '05': () => import('./builders/05.ts'),
  '06': () => import('./builders/06.ts'),
  '07': () => import('./builders/07.ts'),
  '08': () => import('./builders/08.ts'),
  '09': () => import('./builders/09.ts'),
  '10': () => import('./builders/10.ts'),
  '11': () => import('./builders/11.ts'),
  '12': () => import('./builders/12.ts'),
  '13': () => import('./builders/13.ts'),
  '14': () => import('./builders/14.ts'),
};

export const catalog = MODEL_SPECS.map(({ id, no, title }) => ({
  id: 'cell_' + no, title, route: id, number: no, index: Number(no)-1
}));
export type Specimen = typeof catalog[number];
export type Assembly = ReturnType<typeof prepareSpecimen>;

export async function createAssembly(item: Specimen, isCurrent: () => boolean): Promise<Assembly | null> {
  const module = await factories[item.number]();
  if (!isCurrent()) return null;
  return prepareSpecimen(module.default(), item.index, item.route);
}
