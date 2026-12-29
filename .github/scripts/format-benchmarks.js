import fs from 'node:fs';

const inputPath = process.argv[2] ?? 'vitest-raw.json';
const outputPath = process.argv[3] ?? 'bench-results.json';

const raw = JSON.parse(fs.readFileSync(inputPath, 'utf8'));
const suites = Array.isArray(raw.testResults) ? raw.testResults : [];

const results = [];

for (const suite of suites) {
  if (Array.isArray(suite.benchmarks)) {
    for (const b of suite.benchmarks) {
      results.push({
        name: b.name,
        unit: 'ops/sec',
        value: b.hz ?? b.mean ?? 0
      });
    }
    continue;
  }

  const assertions = Array.isArray(suite.assertionResults) ? suite.assertionResults : [];
  for (const item of assertions) {
    if (item.status === 'failed') {
      continue;
    }

    results.push({
      name: item.fullName ?? item.title ?? suite.name ?? 'benchmark',
      unit: 'ms',
      value: typeof item.duration === 'number' ? item.duration : 0
    });
  }
}

if (results.length === 0) {
  console.error('No benchmarks were formatted. Raw keys:', Object.keys(raw));
  if (suites[0]) {
    console.error('First entry keys:', Object.keys(suites[0]));
  }
  process.exit(1);
}

fs.writeFileSync(outputPath, JSON.stringify(results, null, 2));
