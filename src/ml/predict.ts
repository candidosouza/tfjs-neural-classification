import tf from '@tensorflow/tfjs-node';
import type { FeatureVector, Prediction } from '../domain/types.js';

export async function predict(
  model: tf.LayersModel,
  featureVectors: FeatureVector[]
): Promise<Prediction[]> {
  const inputTensor = tf.tensor2d(featureVectors);
  const predictionTensor = model.predict(inputTensor);

  if (Array.isArray(predictionTensor)) {
    throw new Error('O modelo retornou multiplos tensores de previsao.');
  }

  const predictionArray = (await predictionTensor.array()) as number[][];
  return predictionArray[0].map((prob, index) => ({ prob, index }));
}
