import tf from '@tensorflow/tfjs-node';

export function createModel(): tf.Sequential {
  const model = tf.sequential();

  // Cada entrada possui 7 valores:
  // idade normalizada, 3 flags para cor e 3 para localizacao.
  model.add(tf.layers.dense({ inputShape: [7], units: 80, activation: 'relu' }));

  // A saida tem 3 neuronios, um para cada classe prevista.
  model.add(tf.layers.dense({ units: 3, activation: 'softmax' }));

  model.compile({
    optimizer: 'adam',
    loss: 'categoricalCrossentropy',
    metrics: ['accuracy']
  });

  return model;
}

export async function trainModel(
  inputXs: tf.Tensor2D,
  outputYs: tf.Tensor2D
): Promise<tf.LayersModel> {
  const model = createModel();

  await model.fit(inputXs, outputYs, {
    verbose: 0,
    epochs: 100,
    shuffle: true
  });

  return model;
}
