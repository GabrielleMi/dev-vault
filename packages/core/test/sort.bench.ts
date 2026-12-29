import { test } from 'vitest';
import { sort } from '../src';
import { datasets } from './utils';

// store the reference locally to bypass the getter
const _sort = sort;
const frBaseNumericCollator = new Intl.Collator('fr', { sensitivity: 'base', numeric: true });

datasets.forEach((dataset, index) => {
  test(`sort() - Dataset ${index + 1} (${dataset.length} items)`, async ({ bench }) => {
    await bench('Simple property sort (String path)', () => {
      _sort(dataset).by('name');
    }).run();

    await bench('Multi-criteria sort (Multi-keys)', () => {
      _sort(dataset).by('metadata.role', 'age');
    }).run();

    await bench('Deep nested path sort (Deep path)', () => {
      _sort(dataset).by('metadata.score');
    }).run({
      time: 2000,
      iterations: 200
    });

    await bench('Specific key configuration sort (SortKeyConfig)', () => {
      _sort(dataset).by({ key: 'name', isDesc: true });
    }).run();

    await bench('Custom callback function sort (SortKeyFn)', () => {
      _sort(dataset).by((a, b) => a.age - b.age);
    }).run();

    await bench('With explicit collator instance', () => {
      _sort(dataset, { collator: frBaseNumericCollator }).by('name');
    }).run({
      time: 2000,
      iterations: 200
    });

    await bench('With custom sensitivity options (Cache key generation)', () => {
      _sort(dataset, {
        locale: 'fr',
        options: { sensitivity: 'base', numeric: true }
      }).by('name');
    }).run({
      time: 2000,
      iterations: 200
    });
  });
});
