// The classroom scene and the desktop host expose a synchronous model API.
// The standalone gallery lazy-loads these same numbered modules instead.
import type { Group } from 'three';
import { MODEL_SPECS } from '../model-catalog.js';
import build01 from './builders/01.ts';
import build02 from './builders/02.ts';
import build03 from './builders/03.ts';
import build04 from './builders/04.ts';
import build05 from './builders/05.ts';
import build06 from './builders/06.ts';
import build07 from './builders/07.ts';
import build08 from './builders/08.ts';
import build09 from './builders/09.ts';
import build10 from './builders/10.ts';
import build11 from './builders/11.ts';
import build12 from './builders/12.ts';
import build13 from './builders/13.ts';
import build14 from './builders/14.ts';

type Builder = (focus?: string) => Group;
const factories: Readonly<Record<string, Builder>> = {
  '01': build01,
  '02': build02,
  '03': build03,
  '04': build04,
  '05': build05,
  '06': build06,
  '07': build07,
  '08': build08,
  '09': build09,
  '10': build10,
  '11': build11,
  '12': build12,
  '13': build13,
  '14': build14,
};

export function buildModelSpecimen(id: string, focus?: string): Group {
  const spec = MODEL_SPECS.find(item => item.id === id);
  if (!spec || !factories[spec.no]) throw new RangeError('Unknown model: ' + id);
  const model = factories[spec.no](focus);
  model.name = id;
  return model;
}
