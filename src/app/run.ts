import tf from '@tensorflow/tfjs-node';
import { toFeatureVector } from '../data/preprocess.js';
import { labelNames, trainingFeatures, trainingLabels } from '../data/training-data.js';
import type { Pessoa } from '../domain/types.js';
import { trainModel } from '../ml/model.js';
import { predict } from '../ml/predict.js';

export async function run(): Promise<void> {
  const inputXs = tf.tensor2d(trainingFeatures);
  const outputYs = tf.tensor2d(trainingLabels);

  const model = await trainModel(inputXs, outputYs);

  const person: Pessoa = {
    nome: 'ze',
    idade: 28,
    cor: 'verde',
    localizacao: 'Curitiba'
  };

  const predictions = await predict(model, [toFeatureVector(person)]);
  const results = predictions
    .sort((a, b) => b.prob - a.prob)
    .map((prediction) => `${labelNames[prediction.index]} (${(prediction.prob * 100).toFixed(2)}%)`)
    .join('\n');

  console.log(`Pessoa analisada: ${person.nome}`);
  console.log(results);
}
