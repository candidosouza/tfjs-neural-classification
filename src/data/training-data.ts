import type { FeatureVector, LabelName, LabelVector } from '../domain/types.js';

export const labelNames: readonly LabelName[] = ['premium', 'medium', 'basic'];

export const trainingFeatures: FeatureVector[] = [
  [0.33, 1, 0, 0, 1, 0, 0],
  [0, 0, 1, 0, 0, 1, 0],
  [1, 0, 0, 1, 0, 0, 1]
];

export const trainingLabels: LabelVector[] = [
  [1, 0, 0],
  [0, 1, 0],
  [0, 0, 1]
];
