# tfjs-neural-classification

Estudo introdutorio de classificacao supervisionada com rede neural usando `TensorFlow.js` no Node.js e `TypeScript`.

O projeto treina uma rede neural simples para classificar perfis em 3 categorias:

- `premium`
- `medium`
- `basic`

O objetivo aqui nao e ter um modelo de producao, e sim estudar o fluxo completo:

- definicao de tipos
- preprocessamento de dados
- dados de treino
- criacao do modelo
- treinamento
- inferencia
- organizacao modular de projeto

## O que este projeto faz

O projeto recebe dados tabulares simples sobre uma pessoa:

- `nome`
- `idade`
- `cor`
- `localizacao`

Esses dados sao transformados em um vetor numerico com:

- idade normalizada
- one-hot encoding para cor
- one-hot encoding para localizacao

Exemplo de vetor final:

```txt
[idade_normalizada, azul, vermelho, verde, Sao Paulo, Rio, Curitiba]
```

Depois disso:

1. os dados de treino sao carregados
2. o modelo e criado
3. a rede neural e treinada
4. uma nova pessoa e transformada em `FeatureVector`
5. o modelo retorna probabilidades para cada classe

## Tecnologias

- `Node.js 22.x`
- `TypeScript`
- `TensorFlow.js for Node.js` com `@tensorflow/tfjs-node`
- `tsx` para desenvolvimento
- `Docker Compose` para ambiente consistente

## Estrutura do projeto

```txt
.
├── index.ts
├── docker-compose.yml
├── package.json
├── tsconfig.json
└── src
    ├── app
    │   └── run.ts
    ├── data
    │   ├── preprocess.ts
    │   └── training-data.ts
    ├── domain
    │   └── types.ts
    └── ml
        ├── model.ts
        └── predict.ts
```

## Responsabilidade de cada modulo

### `index.ts`

Ponto de entrada da aplicacao.

Hoje ele apenas chama:

```ts
await run();
```

### `src/app/run.ts`

Orquestra o fluxo da aplicacao:

- monta tensores de treino
- treina o modelo
- prepara a pessoa de exemplo
- executa a previsao
- imprime o resultado

### `src/domain/types.ts`

Define os contratos centrais do projeto:

- `FeatureVector`
- `LabelVector`
- `Prediction`
- `LabelName`
- `Pessoa`
- `Cor`
- `Localizacao`

### `src/data/training-data.ts`

Guarda os dados estaticos de treino:

- `trainingFeatures`
- `trainingLabels`
- `labelNames`

### `src/data/preprocess.ts`

Concentra a transformacao do dado bruto para o formato usado pela rede:

- `normalizeAge`
- `encodeColor`
- `encodeLocation`
- `toFeatureVector`

### `src/ml/model.ts`

Contem a parte de machine learning relacionada ao modelo:

- `createModel`
- `trainModel`

### `src/ml/predict.ts`

Contem a parte de inferencia:

- transforma a entrada em tensor
- executa `model.predict`
- converte a saida para objetos com `prob` e `index`

## Como instalar

### Requisito principal

Use `Node.js 22.x`.

Esse detalhe e importante porque `@tensorflow/tfjs-node` neste projeto foi validado com Node 22. Em versoes mais novas do Node pode haver incompatibilidades de runtime.

### Instalacao local

No diretorio do projeto:

```bash
npm install
```

## Como rodar

### Desenvolvimento

Executa com `tsx` em modo watch:

```bash
npm run dev
```

### Build

Compila o projeto TypeScript para `dist/`:

```bash
npm run build
```

### Execucao

Roda a versao compilada:

```bash
npm run start
```

## Como rodar com Docker

Se quiser usar o ambiente padronizado com Node 22:

```bash
docker compose run --rm app sh -lc "npm run build && npm run start"
```

Esse e o jeito mais seguro de executar o projeto se a sua maquina estiver com uma versao diferente do Node.

## Exemplo de saida

Uma execucao tipica imprime algo parecido com:

```txt
Pessoa analisada: ze
basic (76.41%)
medium (13.71%)
premium (9.89%)
```

Os numeros podem mudar um pouco entre execucoes, porque o treinamento da rede neural envolve inicializacao e ajuste de pesos.

## Como o modelo funciona

O modelo atual e uma rede neural `sequential` com:

1. uma camada densa de entrada com `7` features e `80` neuronios
2. ativacao `relu`
3. uma camada de saida com `3` neuronios
4. ativacao `softmax`

### Entrada

Cada exemplo possui 7 valores:

```txt
[idade_normalizada, azul, vermelho, verde, Sao Paulo, Rio, Curitiba]
```

### Saida

As classes sao representadas em one-hot encoding:

```txt
premium = [1, 0, 0]
medium  = [0, 1, 0]
basic   = [0, 0, 1]
```

### Compilacao do modelo

- `optimizer`: `adam`
- `loss`: `categoricalCrossentropy`
- `metrics`: `accuracy`

Essas escolhas fazem sentido para um problema simples de classificacao multiclasse.

## Fluxo completo da aplicacao

1. Os dados de treino sao carregados de `training-data.ts`.
2. O preprocessamento converte uma `Pessoa` para `FeatureVector`.
3. O TensorFlow cria os tensores de treino.
4. O modelo e treinado com `trainModel`.
5. A nova pessoa e enviada para `predict`.
6. O resultado e ordenado da maior para a menor probabilidade.

## Como estudar este projeto

Uma boa ordem de estudo e:

1. leia `src/domain/types.ts`
2. leia `src/data/training-data.ts`
3. leia `src/data/preprocess.ts`
4. leia `src/ml/model.ts`
5. leia `src/ml/predict.ts`
6. finalize em `src/app/run.ts`

Assim voce entende primeiro os contratos e os dados, depois a transformacao, depois o ML.

## Como modificar o exemplo

Algumas evolucoes naturais para estudo:

- adicionar mais pessoas ao dataset de treino
- criar novas cores e localizacoes
- mudar a normalizacao da idade
- testar outra quantidade de neuronios
- aumentar o numero de `epochs`
- mover a pessoa de exemplo para um arquivo proprio
- adicionar testes para `preprocess.ts`

## Limitacoes deste projeto

- o dataset e muito pequeno
- os dados sao artificiais
- a normalizacao esta fixa no intervalo `25` a `40`
- o modelo existe para aprendizado, nao para uso real de negocio

## Proximos passos sugeridos

- adicionar testes unitarios para preprocessamento
- separar configuracoes do modelo em um arquivo proprio
- criar mais exemplos de inferencia
- salvar e carregar o modelo treinado
- substituir dados manuais por um arquivo externo

## Scripts disponiveis

```bash
npm run dev
npm run build
npm run start
```

## Licenca

Este projeto esta com licenca `ISC`, conforme o `package.json`.
