import { earth } from './earth';
import { mapping } from './mapping';
import { signals } from './signals';
import { platforms } from './platforms';
import { life } from './life';
import { cosmos } from './cosmos';
import { analysis } from './analysis';
import { flight } from './flight';
import { workflows } from './workflows';
import type { Scene } from './draw';
export const illustrations: Record<string, Scene> = {
  ...earth,
  ...mapping,
  ...signals,
  ...platforms,
  ...life,
  ...cosmos,
  ...analysis,
  ...flight,
  ...workflows,
};
