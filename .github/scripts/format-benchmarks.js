import fs from 'node:fs';
import path from 'node:path';

const joinName = (...parts) => parts.filter((part) => typeof part === 'string' && part.trim().length > 0).join(' > ');

const getHz = (benchmarkLike) => {
  const value = benchmarkLike?.hz ?? benchmarkLike?.result?.benchmark?.hz ?? benchmarkLike?.result?.hz;
  return Number.isFinite(value) ? value : null;
};

const decodeHtmlEntities = (value) => {
  if (typeof value !== 'string') {
    return '';
  }

  return value
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&gt;/g, '>')
    .replace(/&lt;/g, '<')
    .replace(/&amp;/g, '&')
    .trim();
};

try {
  const rawPath = path.resolve('vitest-raw.json');
  const outputPath = path.resolve('bench-results.json');

  if (!fs.existsSync(rawPath)) {
    console.error(`Error: Input file not found at ${rawPath}`);
    process.exit(1);
  }

  const raw = JSON.parse(fs.readFileSync(rawPath, 'utf8'));
  const formatted = [];
  const seenNameCount = new Map();

  const pushBenchmark = (name, hz) => {
    if (!(name && Number.isFinite(hz))) {
      return;
    }

    const nextCount = (seenNameCount.get(name) ?? 0) + 1;
    seenNameCount.set(name, nextCount);

    formatted.push({
      name: nextCount === 1 ? name : `${name} [${nextCount}]`,
      value: Math.round(hz),
      unit: 'hz'
    });
  };

  const walkTasks = (tasks, parents = []) => {
    if (!Array.isArray(tasks)) {
      return;
    }

    for (const task of tasks) {
      if (!task || typeof task !== 'object') {
        continue;
      }

      if (task.type === 'suite') {
        walkTasks(task.tasks, [...parents, task.name]);
        continue;
      }

      if (task.type === 'benchmark') {
        const name = joinName(...parents, task.name) || (typeof task.name === 'string' ? task.name : null);
        pushBenchmark(name, getHz(task));
      }
    }
  };

  const entries = Array.isArray(raw.files) ? raw.files : Array.isArray(raw.testResults) ? raw.testResults : [];

  for (const file of entries) {
    if (Array.isArray(file.tasks)) {
      walkTasks(file.tasks, file.name ? [file.name] : []);
    } else if (Array.isArray(file.groups)) {
      for (const group of file.groups) {
        if (!Array.isArray(group.benchmarks)) {
          continue;
        }
        const groupFullName = decodeHtmlEntities(group.fullName);
        for (const bench of group.benchmarks) {
          pushBenchmark(joinName(groupFullName, bench.name), getHz(bench));
        }
      }
    } else if (Array.isArray(file.assertionResults)) {
      for (const assertion of file.assertionResults) {
        const name = joinName(...(assertion.ancestorTitles ?? []), assertion.title);
        pushBenchmark(name, getHz(assertion));
      }
    }
  }

  if (formatted.length === 0) {
    console.error('Error: No benchmarks were formatted. Raw keys:', Object.keys(raw));
    if (entries[0]) {
      console.error('First entry keys:', Object.keys(entries[0]));
    }
    process.exit(1);
  }

  fs.writeFileSync(outputPath, JSON.stringify(formatted, null, 2));
  // biome-ignore lint/suspicious/noConsole: Used in CLI
  console.log(`Successfully formatted ${formatted.length} benchmarks to ${outputPath}`);
} catch (error) {
  console.error('Failed to parse or format benchmark results:', error);
  process.exit(1);
}
