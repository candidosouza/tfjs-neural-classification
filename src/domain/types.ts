export type FeatureVector = [
    number, 
    number, 
    number, 
    number, 
    number, 
    number, 
    number
];

export type LabelVector = [number, number, number];

export type Prediction = { 
    prob: number; 
    index: number 
};

export type LabelName = 'premium' | 'medium' | 'basic';

export type Cor = 'azul' | 'vermelho' | 'verde';

export type Localizacao = 'Sao Paulo' | 'Rio' | 'Curitiba';

export type Pessoa = {
  nome: string;
  idade: number;
  cor: Cor;
  localizacao: Localizacao;
};
