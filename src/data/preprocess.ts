import type { Cor, FeatureVector, Localizacao, Pessoa } from '../domain/types.js';

const AGE_MIN = 25;
const AGE_MAX = 40;

export function normalizeAge(age: number, minAge = AGE_MIN, maxAge = AGE_MAX): number {
  return (age - minAge) / (maxAge - minAge);
}

export function encodeColor(color: Cor): [number, number, number] {
  return [
    color === 'azul' ? 1 : 0,
    color === 'vermelho' ? 1 : 0,
    color === 'verde' ? 1 : 0
  ];
}

export function encodeLocation(location: Localizacao): [number, number, number] {
  return [
    location === 'Sao Paulo' ? 1 : 0,
    location === 'Rio' ? 1 : 0,
    location === 'Curitiba' ? 1 : 0
  ];
}

export function toFeatureVector(person: Pessoa): FeatureVector {
  return [
    normalizeAge(person.idade),
    ...encodeColor(person.cor),
    ...encodeLocation(person.localizacao)
  ];
}
