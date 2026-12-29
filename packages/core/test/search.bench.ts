import { test } from 'vitest';
import { search } from '../src';
import { datasets } from './utils';

// store the reference locally to bypass the getter
const _search = search;

datasets.forEach((dataset, index) => {
  test(`search() - Dataset ${index + 1} (${dataset.length} items)`, async ({ bench }) => {
    await bench('Exact Match - Simple key', () => {
      _search(dataset, { keys: ['name'] }).with('Alice_41');
    }).run({
      time: 2000,
      iterations: 200
    });

    await bench('Exact Match - Deep path (3 levels)', () => {
      _search(dataset, { keys: ['profile.details.bio'] }).with('cosmos');
    }).run({
      time: 2000,
      iterations: 200
    });

    await bench('Fuzzy Match - Threshold 0.8', () => {
      _search(dataset, { keys: ['name'], threshold: 0.8 }).with('Alic_41');
    }).run({
      time: 2000,
      iterations: 200
    });

    await bench('Multi-term Search - Exact match', () => {
      _search(dataset, { keys: ['name', 'profile.email'] }).with('Gabrielle_8', 'user.50@company');
    }).run({
      time: 2000,
      iterations: 200
    });

    await bench('Case Sensitive scan', () => {
      _search(dataset, { keys: ['code'], isCaseSensitive: true }).with('CODE-50-XYZ');
    }).run({
      time: 2000,
      iterations: 200
    });

    await bench('Normalized scan', () => {
      _search(dataset, { keys: ['code'], isCaseSensitive: false }).with('code-50-xyz');
    }).run({
      time: 2000,
      iterations: 200
    });
  });
});
