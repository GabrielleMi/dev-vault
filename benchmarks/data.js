window.BENCHMARK_DATA = {
  "lastUpdate": 1798579975974,
  "repoUrl": "https://github.com/GabrielleMi/dev-vault",
  "entries": {
    "Vitest Performance Run": [
      {
        "commit": {
          "author": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "committer": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "id": "080e0927e28e05ee174b6aa6cada5fcb9290f25d",
          "message": "chore: benchmarks",
          "timestamp": "2026-06-17T16:53:01Z",
          "url": "https://github.com/GabrielleMi/dev-vault/pull/28/commits/080e0927e28e05ee174b6aa6cada5fcb9290f25d"
        },
        "date": 1781784758400,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "Simple access (1 level)",
            "value": 7598891,
            "unit": "hz"
          },
          {
            "name": "Deep nested path (4 levels)",
            "value": 6148012,
            "unit": "hz"
          },
          {
            "name": "Array access",
            "value": 6314950,
            "unit": "hz"
          },
          {
            "name": "Deep complex mixed path",
            "value": 5940611,
            "unit": "hz"
          },
          {
            "name": "Early failure (Non-existent path in the middle)",
            "value": 6556300,
            "unit": "hz"
          },
          {
            "name": "Edge case (Empty string key)",
            "value": 13426289,
            "unit": "hz"
          },
          {
            "name": "Exact Match - Simple key",
            "value": 23779,
            "unit": "hz"
          },
          {
            "name": "Exact Match - Deep path (3 levels)",
            "value": 19242,
            "unit": "hz"
          },
          {
            "name": "Fuzzy Match (Levenshtein) - Threshold 0.8",
            "value": 13123,
            "unit": "hz"
          },
          {
            "name": "Multi-term Search - Exact match",
            "value": 18196,
            "unit": "hz"
          },
          {
            "name": "Exact Match - Linear scan flat key",
            "value": 245,
            "unit": "hz"
          },
          {
            "name": "Exact Match - Linear scan deep path",
            "value": 246,
            "unit": "hz"
          },
          {
            "name": "Case Sensitive vs Normalized scan",
            "value": 590,
            "unit": "hz"
          },
          {
            "name": "Fuzzy Match - High execution cost scale",
            "value": 116,
            "unit": "hz"
          },
          {
            "name": "Simple property sort (String path)",
            "value": 16619,
            "unit": "hz"
          },
          {
            "name": "Multi-criteria sort (Multi-keys)",
            "value": 8657,
            "unit": "hz"
          },
          {
            "name": "Deep nested path sort (Deep path)",
            "value": 12545,
            "unit": "hz"
          },
          {
            "name": "Specific key configuration sort (SortKeyConfig)",
            "value": 14108,
            "unit": "hz"
          },
          {
            "name": "Custom callback function sort (SortKeyFn)",
            "value": 120602,
            "unit": "hz"
          },
          {
            "name": "Simple property sort (String path)",
            "value": 95,
            "unit": "hz"
          },
          {
            "name": "Multi-criteria sort (Multi-keys)",
            "value": 39,
            "unit": "hz"
          },
          {
            "name": "Specific key configuration sort (SortKeyConfig)",
            "value": 93,
            "unit": "hz"
          },
          {
            "name": "Without global options (Uses default cache)",
            "value": 14254,
            "unit": "hz"
          },
          {
            "name": "With custom sensitivity options (Cache key generation)",
            "value": 10881,
            "unit": "hz"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "committer": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "id": "080e0927e28e05ee174b6aa6cada5fcb9290f25d",
          "message": "chore: benchmarks",
          "timestamp": "2026-06-17T16:53:01Z",
          "url": "https://github.com/GabrielleMi/dev-vault/pull/28/commits/080e0927e28e05ee174b6aa6cada5fcb9290f25d"
        },
        "date": 1781784920549,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "Simple access (1 level)",
            "value": 7603828,
            "unit": "hz"
          },
          {
            "name": "Deep nested path (4 levels)",
            "value": 5639670,
            "unit": "hz"
          },
          {
            "name": "Array access",
            "value": 6014091,
            "unit": "hz"
          },
          {
            "name": "Deep complex mixed path",
            "value": 4968523,
            "unit": "hz"
          },
          {
            "name": "Early failure (Non-existent path in the middle)",
            "value": 6373130,
            "unit": "hz"
          },
          {
            "name": "Edge case (Empty string key)",
            "value": 13694134,
            "unit": "hz"
          },
          {
            "name": "Exact Match - Simple key",
            "value": 21146,
            "unit": "hz"
          },
          {
            "name": "Exact Match - Deep path (3 levels)",
            "value": 17532,
            "unit": "hz"
          },
          {
            "name": "Fuzzy Match (Levenshtein) - Threshold 0.8",
            "value": 12382,
            "unit": "hz"
          },
          {
            "name": "Multi-term Search - Exact match",
            "value": 16027,
            "unit": "hz"
          },
          {
            "name": "Exact Match - Linear scan flat key",
            "value": 216,
            "unit": "hz"
          },
          {
            "name": "Exact Match - Linear scan deep path",
            "value": 218,
            "unit": "hz"
          },
          {
            "name": "Case Sensitive vs Normalized scan",
            "value": 567,
            "unit": "hz"
          },
          {
            "name": "Fuzzy Match - High execution cost scale",
            "value": 107,
            "unit": "hz"
          },
          {
            "name": "Simple property sort (String path)",
            "value": 15527,
            "unit": "hz"
          },
          {
            "name": "Multi-criteria sort (Multi-keys)",
            "value": 8779,
            "unit": "hz"
          },
          {
            "name": "Deep nested path sort (Deep path)",
            "value": 13651,
            "unit": "hz"
          },
          {
            "name": "Specific key configuration sort (SortKeyConfig)",
            "value": 13500,
            "unit": "hz"
          },
          {
            "name": "Custom callback function sort (SortKeyFn)",
            "value": 131678,
            "unit": "hz"
          },
          {
            "name": "Simple property sort (String path)",
            "value": 94,
            "unit": "hz"
          },
          {
            "name": "Multi-criteria sort (Multi-keys)",
            "value": 42,
            "unit": "hz"
          },
          {
            "name": "Specific key configuration sort (SortKeyConfig)",
            "value": 92,
            "unit": "hz"
          },
          {
            "name": "Without global options (Uses default cache)",
            "value": 13673,
            "unit": "hz"
          },
          {
            "name": "With custom sensitivity options (Cache key generation)",
            "value": 9105,
            "unit": "hz"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "committer": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "id": "d265e5ccfec185b7064681df7f7525fe01c3f73d",
          "message": "chore: benchmarks",
          "timestamp": "2026-06-17T16:53:01Z",
          "url": "https://github.com/GabrielleMi/dev-vault/pull/28/commits/d265e5ccfec185b7064681df7f7525fe01c3f73d"
        },
        "date": 1781832172151,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "Simple access (1 level)",
            "value": 7395396,
            "unit": "hz"
          },
          {
            "name": "Deep nested path (4 levels)",
            "value": 5627786,
            "unit": "hz"
          },
          {
            "name": "Array access",
            "value": 5849142,
            "unit": "hz"
          },
          {
            "name": "Deep complex mixed path",
            "value": 5271681,
            "unit": "hz"
          },
          {
            "name": "Early failure (Non-existent path in the middle)",
            "value": 5991701,
            "unit": "hz"
          },
          {
            "name": "Edge case (Empty string key)",
            "value": 11240116,
            "unit": "hz"
          },
          {
            "name": "Exact Match - Simple key",
            "value": 18103,
            "unit": "hz"
          },
          {
            "name": "Exact Match - Deep path (3 levels)",
            "value": 15388,
            "unit": "hz"
          },
          {
            "name": "Fuzzy Match (Levenshtein) - Threshold 0.8",
            "value": 11072,
            "unit": "hz"
          },
          {
            "name": "Multi-term Search - Exact match",
            "value": 13513,
            "unit": "hz"
          },
          {
            "name": "Exact Match - Linear scan flat key",
            "value": 187,
            "unit": "hz"
          },
          {
            "name": "Exact Match - Linear scan deep path",
            "value": 191,
            "unit": "hz"
          },
          {
            "name": "Case Sensitive vs Normalized scan",
            "value": 607,
            "unit": "hz"
          },
          {
            "name": "Fuzzy Match - High execution cost scale",
            "value": 104,
            "unit": "hz"
          },
          {
            "name": "Simple property sort (String path)",
            "value": 16927,
            "unit": "hz"
          },
          {
            "name": "Multi-criteria sort (Multi-keys)",
            "value": 9015,
            "unit": "hz"
          },
          {
            "name": "Deep nested path sort (Deep path)",
            "value": 13610,
            "unit": "hz"
          },
          {
            "name": "Specific key configuration sort (SortKeyConfig)",
            "value": 14064,
            "unit": "hz"
          },
          {
            "name": "Custom callback function sort (SortKeyFn)",
            "value": 128117,
            "unit": "hz"
          },
          {
            "name": "Simple property sort (String path) [2]",
            "value": 95,
            "unit": "hz"
          },
          {
            "name": "Multi-criteria sort (Multi-keys) [2]",
            "value": 41,
            "unit": "hz"
          },
          {
            "name": "Specific key configuration sort (SortKeyConfig) [2]",
            "value": 92,
            "unit": "hz"
          },
          {
            "name": "Without global options (Uses default cache)",
            "value": 14401,
            "unit": "hz"
          },
          {
            "name": "With custom sensitivity options (Cache key generation)",
            "value": 10530,
            "unit": "hz"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "committer": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "id": "d9505b0f108d37b063f45440d0c6f4ad9cbdfca6",
          "message": "chore: benchmarks",
          "timestamp": "2026-06-17T16:53:01Z",
          "url": "https://github.com/GabrielleMi/dev-vault/pull/28/commits/d9505b0f108d37b063f45440d0c6f4ad9cbdfca6"
        },
        "date": 1781832460636,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "/home/runner/work/dev-vault/dev-vault/packages/core/test/object.bench.ts > group-1 > Simple access (1 level)",
            "value": 6887473,
            "unit": "hz"
          },
          {
            "name": "/home/runner/work/dev-vault/dev-vault/packages/core/test/object.bench.ts > group-1 > Deep nested path (4 levels)",
            "value": 4992644,
            "unit": "hz"
          },
          {
            "name": "/home/runner/work/dev-vault/dev-vault/packages/core/test/object.bench.ts > group-1 > Array access",
            "value": 5441694,
            "unit": "hz"
          },
          {
            "name": "/home/runner/work/dev-vault/dev-vault/packages/core/test/object.bench.ts > group-1 > Deep complex mixed path",
            "value": 5061071,
            "unit": "hz"
          },
          {
            "name": "/home/runner/work/dev-vault/dev-vault/packages/core/test/object.bench.ts > group-1 > Early failure (Non-existent path in the middle)",
            "value": 5503053,
            "unit": "hz"
          },
          {
            "name": "/home/runner/work/dev-vault/dev-vault/packages/core/test/object.bench.ts > group-1 > Edge case (Empty string key)",
            "value": 10725922,
            "unit": "hz"
          },
          {
            "name": "/home/runner/work/dev-vault/dev-vault/packages/core/test/search.bench.ts > group-1 > Exact Match - Simple key",
            "value": 17044,
            "unit": "hz"
          },
          {
            "name": "/home/runner/work/dev-vault/dev-vault/packages/core/test/search.bench.ts > group-1 > Exact Match - Deep path (3 levels)",
            "value": 14810,
            "unit": "hz"
          },
          {
            "name": "/home/runner/work/dev-vault/dev-vault/packages/core/test/search.bench.ts > group-1 > Fuzzy Match (Levenshtein) - Threshold 0.8",
            "value": 10504,
            "unit": "hz"
          },
          {
            "name": "/home/runner/work/dev-vault/dev-vault/packages/core/test/search.bench.ts > group-1 > Multi-term Search - Exact match",
            "value": 13071,
            "unit": "hz"
          },
          {
            "name": "/home/runner/work/dev-vault/dev-vault/packages/core/test/search.bench.ts > group-2 > Exact Match - Linear scan flat key",
            "value": 175,
            "unit": "hz"
          },
          {
            "name": "/home/runner/work/dev-vault/dev-vault/packages/core/test/search.bench.ts > group-2 > Exact Match - Linear scan deep path",
            "value": 181,
            "unit": "hz"
          },
          {
            "name": "/home/runner/work/dev-vault/dev-vault/packages/core/test/search.bench.ts > group-2 > Case Sensitive vs Normalized scan",
            "value": 498,
            "unit": "hz"
          },
          {
            "name": "/home/runner/work/dev-vault/dev-vault/packages/core/test/search.bench.ts > group-2 > Fuzzy Match - High execution cost scale",
            "value": 96,
            "unit": "hz"
          },
          {
            "name": "/home/runner/work/dev-vault/dev-vault/packages/core/test/sort.bench.ts > group-1 > Simple property sort (String path)",
            "value": 14788,
            "unit": "hz"
          },
          {
            "name": "/home/runner/work/dev-vault/dev-vault/packages/core/test/sort.bench.ts > group-1 > Multi-criteria sort (Multi-keys)",
            "value": 8837,
            "unit": "hz"
          },
          {
            "name": "/home/runner/work/dev-vault/dev-vault/packages/core/test/sort.bench.ts > group-1 > Deep nested path sort (Deep path)",
            "value": 12866,
            "unit": "hz"
          },
          {
            "name": "/home/runner/work/dev-vault/dev-vault/packages/core/test/sort.bench.ts > group-1 > Specific key configuration sort (SortKeyConfig)",
            "value": 12977,
            "unit": "hz"
          },
          {
            "name": "/home/runner/work/dev-vault/dev-vault/packages/core/test/sort.bench.ts > group-1 > Custom callback function sort (SortKeyFn)",
            "value": 113934,
            "unit": "hz"
          },
          {
            "name": "/home/runner/work/dev-vault/dev-vault/packages/core/test/sort.bench.ts > group-2 > Simple property sort (String path)",
            "value": 91,
            "unit": "hz"
          },
          {
            "name": "/home/runner/work/dev-vault/dev-vault/packages/core/test/sort.bench.ts > group-2 > Multi-criteria sort (Multi-keys)",
            "value": 40,
            "unit": "hz"
          },
          {
            "name": "/home/runner/work/dev-vault/dev-vault/packages/core/test/sort.bench.ts > group-2 > Specific key configuration sort (SortKeyConfig)",
            "value": 88,
            "unit": "hz"
          },
          {
            "name": "/home/runner/work/dev-vault/dev-vault/packages/core/test/sort.bench.ts > group-3 > Without global options (Uses default cache)",
            "value": 13267,
            "unit": "hz"
          },
          {
            "name": "/home/runner/work/dev-vault/dev-vault/packages/core/test/sort.bench.ts > group-3 > With custom sensitivity options (Cache key generation)",
            "value": 9855,
            "unit": "hz"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "committer": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "id": "4deeb4da0c17bfa263b4916caa20c84be9be75fa",
          "message": "chore: benchmarks",
          "timestamp": "2026-06-17T16:53:01Z",
          "url": "https://github.com/GabrielleMi/dev-vault/pull/28/commits/4deeb4da0c17bfa263b4916caa20c84be9be75fa"
        },
        "date": 1781832717286,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "test/object.bench.ts > getEntry - Performance Suite > Simple access (1 level)",
            "value": 6780695,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry - Performance Suite > Deep nested path (4 levels)",
            "value": 5066891,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry - Performance Suite > Array access",
            "value": 5517405,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry - Performance Suite > Deep complex mixed path",
            "value": 5069182,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry - Performance Suite > Early failure (Non-existent path in the middle)",
            "value": 5550499,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry - Performance Suite > Edge case (Empty string key)",
            "value": 10645268,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > Search - Small Dataset (100 items) > Exact Match - Simple key",
            "value": 17063,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > Search - Small Dataset (100 items) > Exact Match - Deep path (3 levels)",
            "value": 15134,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > Search - Small Dataset (100 items) > Fuzzy Match (Levenshtein) - Threshold 0.8",
            "value": 10608,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > Search - Small Dataset (100 items) > Multi-term Search - Exact match",
            "value": 13302,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > Search - Large Dataset (10,000 items) > Exact Match - Linear scan flat key",
            "value": 177,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > Search - Large Dataset (10,000 items) > Exact Match - Linear scan deep path",
            "value": 185,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > Search - Large Dataset (10,000 items) > Case Sensitive vs Normalized scan",
            "value": 496,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > Search - Large Dataset (10,000 items) > Fuzzy Match - High execution cost scale",
            "value": 98,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > Sort - Small Dataset (100 items) > Simple property sort (String path)",
            "value": 15255,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > Sort - Small Dataset (100 items) > Multi-criteria sort (Multi-keys)",
            "value": 8846,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > Sort - Small Dataset (100 items) > Deep nested path sort (Deep path)",
            "value": 13626,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > Sort - Small Dataset (100 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 11591,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > Sort - Small Dataset (100 items) > Custom callback function sort (SortKeyFn)",
            "value": 117968,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > Sort - Large Dataset (10,000 items) > Simple property sort (String path)",
            "value": 92,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > Sort - Large Dataset (10,000 items) > Multi-criteria sort (Multi-keys)",
            "value": 41,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > Sort - Large Dataset (10,000 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 89,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > Sort - Cache & Collator Performance > Without global options (Uses default cache)",
            "value": 13634,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > Sort - Cache & Collator Performance > With custom sensitivity options (Cache key generation)",
            "value": 9958,
            "unit": "hz"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "committer": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "id": "0cac04f2776ac7e4a45d4986be330f0258bebdd6",
          "message": "feat(core): export isDefined utility function",
          "timestamp": "2026-06-28T23:34:17Z",
          "url": "https://github.com/GabrielleMi/dev-vault/pull/40/commits/0cac04f2776ac7e4a45d4986be330f0258bebdd6"
        },
        "date": 1783727145639,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "test/object.bench.ts > getEntry() > Simple access (1 level)",
            "value": 6613657,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep nested path (4 levels)",
            "value": 5230347,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Array access",
            "value": 5334974,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep complex mixed path",
            "value": 4754225,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Early failure (Non-existent path in the middle)",
            "value": 5598011,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Edge case (Empty string key)",
            "value": 10840100,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Simple key",
            "value": 56435,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Deep path (3 levels)",
            "value": 35001,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Fuzzy Match - Threshold 0.8",
            "value": 23240,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Multi-term Search - Exact match",
            "value": 57142,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Case Sensitive scan",
            "value": 80648,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Normalized scan",
            "value": 49864,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Simple key",
            "value": 503,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Deep path (3 levels)",
            "value": 354,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Fuzzy Match - Threshold 0.8",
            "value": 218,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Multi-term Search - Exact match",
            "value": 536,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Case Sensitive scan",
            "value": 791,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Normalized scan",
            "value": 466,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Simple property sort (String path)",
            "value": 25352,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Multi-criteria sort (Multi-keys)",
            "value": 34367,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Deep nested path sort (Deep path)",
            "value": 97462,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 24707,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Custom callback function sort (SortKeyFn)",
            "value": 117203,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With explicit collator instance",
            "value": 15330,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With custom sensitivity options (Cache key generation)",
            "value": 15169,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Simple property sort (String path)",
            "value": 160,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Multi-criteria sort (Multi-keys)",
            "value": 235,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Deep nested path sort (Deep path)",
            "value": 579,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 165,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Custom callback function sort (SortKeyFn)",
            "value": 730,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With explicit collator instance",
            "value": 104,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With custom sensitivity options (Cache key generation)",
            "value": 104,
            "unit": "hz"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "committer": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "id": "a6ee021a07668bf54b47b2d69fbad6c84802fdf2",
          "message": "feat(time): add convertTime wrapper",
          "timestamp": "2026-07-10T23:48:10Z",
          "url": "https://github.com/GabrielleMi/dev-vault/pull/42/commits/a6ee021a07668bf54b47b2d69fbad6c84802fdf2"
        },
        "date": 1783786815450,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "test/object.bench.ts > getEntry() > Simple access (1 level)",
            "value": 9016200,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep nested path (4 levels)",
            "value": 6364830,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Array access",
            "value": 6983098,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep complex mixed path",
            "value": 6087585,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Early failure (Non-existent path in the middle)",
            "value": 7171116,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Edge case (Empty string key)",
            "value": 13196638,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Simple key",
            "value": 77527,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Deep path (3 levels)",
            "value": 46811,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Fuzzy Match - Threshold 0.8",
            "value": 31874,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Multi-term Search - Exact match",
            "value": 69371,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Case Sensitive scan",
            "value": 114140,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Normalized scan",
            "value": 70224,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Simple key",
            "value": 668,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Deep path (3 levels)",
            "value": 454,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Fuzzy Match - Threshold 0.8",
            "value": 304,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Multi-term Search - Exact match",
            "value": 699,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Case Sensitive scan",
            "value": 1109,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Normalized scan",
            "value": 659,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Simple property sort (String path)",
            "value": 28647,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Multi-criteria sort (Multi-keys)",
            "value": 40975,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Deep nested path sort (Deep path)",
            "value": 113207,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 28424,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Custom callback function sort (SortKeyFn)",
            "value": 150003,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With explicit collator instance",
            "value": 17657,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With custom sensitivity options (Cache key generation)",
            "value": 17356,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Simple property sort (String path)",
            "value": 183,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Multi-criteria sort (Multi-keys)",
            "value": 273,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Deep nested path sort (Deep path)",
            "value": 683,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 177,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Custom callback function sort (SortKeyFn)",
            "value": 988,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With explicit collator instance",
            "value": 121,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With custom sensitivity options (Cache key generation)",
            "value": 121,
            "unit": "hz"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "committer": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "id": "0dbaba1eb2d6bbd64017b2718bcf18836499cfd3",
          "message": "chore(deps-dev): bump @changesets/cli from 2.31.0 to 2.31.1",
          "timestamp": "2026-07-11T17:17:38Z",
          "url": "https://github.com/GabrielleMi/dev-vault/pull/44/commits/0dbaba1eb2d6bbd64017b2718bcf18836499cfd3"
        },
        "date": 1784334869515,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "test/object.bench.ts > getEntry() > Simple access (1 level)",
            "value": 6592518,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep nested path (4 levels)",
            "value": 5165453,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Array access",
            "value": 5303759,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep complex mixed path",
            "value": 4824763,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Early failure (Non-existent path in the middle)",
            "value": 5554109,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Edge case (Empty string key)",
            "value": 10023920,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Simple key",
            "value": 64865,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Deep path (3 levels)",
            "value": 33943,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Fuzzy Match - Threshold 0.8",
            "value": 23467,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Multi-term Search - Exact match",
            "value": 54869,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Case Sensitive scan",
            "value": 81537,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Normalized scan",
            "value": 53387,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Simple key",
            "value": 604,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Deep path (3 levels)",
            "value": 345,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Fuzzy Match - Threshold 0.8",
            "value": 220,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Multi-term Search - Exact match",
            "value": 506,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Case Sensitive scan",
            "value": 768,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Normalized scan",
            "value": 498,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Simple property sort (String path)",
            "value": 25302,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Multi-criteria sort (Multi-keys)",
            "value": 34017,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Deep nested path sort (Deep path)",
            "value": 96064,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 24652,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Custom callback function sort (SortKeyFn)",
            "value": 115725,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With explicit collator instance",
            "value": 15222,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With custom sensitivity options (Cache key generation)",
            "value": 15007,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Simple property sort (String path)",
            "value": 160,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Multi-criteria sort (Multi-keys)",
            "value": 224,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Deep nested path sort (Deep path)",
            "value": 558,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 162,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Custom callback function sort (SortKeyFn)",
            "value": 736,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With explicit collator instance",
            "value": 103,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With custom sensitivity options (Cache key generation)",
            "value": 103,
            "unit": "hz"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "committer": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "id": "a516671c5b9ca00bcf1069afaaf7c61518b4718b",
          "message": "chore(deps-dev): bump eslint-plugin-jsdoc from 63.0.13 to 63.0.14",
          "timestamp": "2026-07-11T17:17:38Z",
          "url": "https://github.com/GabrielleMi/dev-vault/pull/45/commits/a516671c5b9ca00bcf1069afaaf7c61518b4718b"
        },
        "date": 1784334885489,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "test/object.bench.ts > getEntry() > Simple access (1 level)",
            "value": 8912021,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep nested path (4 levels)",
            "value": 6037116,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Array access",
            "value": 6737333,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep complex mixed path",
            "value": 6059303,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Early failure (Non-existent path in the middle)",
            "value": 6881768,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Edge case (Empty string key)",
            "value": 12363589,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Simple key",
            "value": 90016,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Deep path (3 levels)",
            "value": 47391,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Fuzzy Match - Threshold 0.8",
            "value": 31806,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Multi-term Search - Exact match",
            "value": 70874,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Case Sensitive scan",
            "value": 105258,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Normalized scan",
            "value": 73787,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Simple key",
            "value": 716,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Deep path (3 levels)",
            "value": 469,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Fuzzy Match - Threshold 0.8",
            "value": 294,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Multi-term Search - Exact match",
            "value": 711,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Case Sensitive scan",
            "value": 1089,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Normalized scan",
            "value": 697,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Simple property sort (String path)",
            "value": 29410,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Multi-criteria sort (Multi-keys)",
            "value": 41603,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Deep nested path sort (Deep path)",
            "value": 113037,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 29023,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Custom callback function sort (SortKeyFn)",
            "value": 149163,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With explicit collator instance",
            "value": 18185,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With custom sensitivity options (Cache key generation)",
            "value": 17079,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Simple property sort (String path)",
            "value": 189,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Multi-criteria sort (Multi-keys)",
            "value": 278,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Deep nested path sort (Deep path)",
            "value": 697,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 189,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Custom callback function sort (SortKeyFn)",
            "value": 1025,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With explicit collator instance",
            "value": 124,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With custom sensitivity options (Cache key generation)",
            "value": 122,
            "unit": "hz"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "committer": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "id": "d7593a1c3ff36f9bbd4ac55aae0b2011a918fab1",
          "message": "chore(deps-dev): bump typescript-eslint from 8.63.0 to 8.64.0",
          "timestamp": "2026-07-11T17:17:38Z",
          "url": "https://github.com/GabrielleMi/dev-vault/pull/46/commits/d7593a1c3ff36f9bbd4ac55aae0b2011a918fab1"
        },
        "date": 1784334903748,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "test/object.bench.ts > getEntry() > Simple access (1 level)",
            "value": 6816049,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep nested path (4 levels)",
            "value": 4967880,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Array access",
            "value": 5104168,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep complex mixed path",
            "value": 4715934,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Early failure (Non-existent path in the middle)",
            "value": 5530628,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Edge case (Empty string key)",
            "value": 10523108,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Simple key",
            "value": 61453,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Deep path (3 levels)",
            "value": 35040,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Fuzzy Match - Threshold 0.8",
            "value": 24646,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Multi-term Search - Exact match",
            "value": 57371,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Case Sensitive scan",
            "value": 90287,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Normalized scan",
            "value": 56144,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Simple key",
            "value": 511,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Deep path (3 levels)",
            "value": 352,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Fuzzy Match - Threshold 0.8",
            "value": 224,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Multi-term Search - Exact match",
            "value": 543,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Case Sensitive scan",
            "value": 807,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Normalized scan",
            "value": 505,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Simple property sort (String path)",
            "value": 25288,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Multi-criteria sort (Multi-keys)",
            "value": 34319,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Deep nested path sort (Deep path)",
            "value": 96750,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 24496,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Custom callback function sort (SortKeyFn)",
            "value": 116764,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With explicit collator instance",
            "value": 15251,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With custom sensitivity options (Cache key generation)",
            "value": 15056,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Simple property sort (String path)",
            "value": 161,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Multi-criteria sort (Multi-keys)",
            "value": 231,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Deep nested path sort (Deep path)",
            "value": 577,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 165,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Custom callback function sort (SortKeyFn)",
            "value": 724,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With explicit collator instance",
            "value": 105,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With custom sensitivity options (Cache key generation)",
            "value": 105,
            "unit": "hz"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "committer": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "id": "e5b802acbe8b0e6042005ab8a1ba5965ee34135c",
          "message": "chore(deps-dev): bump concurrently from 10.0.3 to 10.0.4",
          "timestamp": "2026-07-11T17:17:38Z",
          "url": "https://github.com/GabrielleMi/dev-vault/pull/47/commits/e5b802acbe8b0e6042005ab8a1ba5965ee34135c"
        },
        "date": 1784939654634,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "test/object.bench.ts > getEntry() > Simple access (1 level)",
            "value": 6714676,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep nested path (4 levels)",
            "value": 5301701,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Array access",
            "value": 5380410,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep complex mixed path",
            "value": 4803068,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Early failure (Non-existent path in the middle)",
            "value": 5889436,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Edge case (Empty string key)",
            "value": 10715652,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Simple key",
            "value": 60526,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Deep path (3 levels)",
            "value": 32944,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Fuzzy Match - Threshold 0.8",
            "value": 24343,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Multi-term Search - Exact match",
            "value": 57446,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Case Sensitive scan",
            "value": 88801,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Normalized scan",
            "value": 57985,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Simple key",
            "value": 521,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Deep path (3 levels)",
            "value": 327,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Fuzzy Match - Threshold 0.8",
            "value": 223,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Multi-term Search - Exact match",
            "value": 543,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Case Sensitive scan",
            "value": 828,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Normalized scan",
            "value": 522,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Simple property sort (String path)",
            "value": 23014,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Multi-criteria sort (Multi-keys)",
            "value": 34496,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Deep nested path sort (Deep path)",
            "value": 96606,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 24570,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Custom callback function sort (SortKeyFn)",
            "value": 116201,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With explicit collator instance",
            "value": 15224,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With custom sensitivity options (Cache key generation)",
            "value": 14938,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Simple property sort (String path)",
            "value": 162,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Multi-criteria sort (Multi-keys)",
            "value": 232,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Deep nested path sort (Deep path)",
            "value": 575,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 165,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Custom callback function sort (SortKeyFn)",
            "value": 721,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With explicit collator instance",
            "value": 104,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With custom sensitivity options (Cache key generation)",
            "value": 104,
            "unit": "hz"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "committer": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "id": "72808916ca51426b3ec08536e81a9be1df7d21b1",
          "message": "chore(deps-dev): bump eslint from 10.7.0 to 10.8.0",
          "timestamp": "2026-07-11T17:17:38Z",
          "url": "https://github.com/GabrielleMi/dev-vault/pull/48/commits/72808916ca51426b3ec08536e81a9be1df7d21b1"
        },
        "date": 1784939674366,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "test/object.bench.ts > getEntry() > Simple access (1 level)",
            "value": 6771581,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep nested path (4 levels)",
            "value": 5140622,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Array access",
            "value": 5226855,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep complex mixed path",
            "value": 4654103,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Early failure (Non-existent path in the middle)",
            "value": 5754682,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Edge case (Empty string key)",
            "value": 10592133,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Simple key",
            "value": 59594,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Deep path (3 levels)",
            "value": 36783,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Fuzzy Match - Threshold 0.8",
            "value": 23994,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Multi-term Search - Exact match",
            "value": 59221,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Case Sensitive scan",
            "value": 86982,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Normalized scan",
            "value": 55037,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Simple key",
            "value": 521,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Deep path (3 levels)",
            "value": 380,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Fuzzy Match - Threshold 0.8",
            "value": 222,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Multi-term Search - Exact match",
            "value": 556,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Case Sensitive scan",
            "value": 841,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Normalized scan",
            "value": 485,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Simple property sort (String path)",
            "value": 25326,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Multi-criteria sort (Multi-keys)",
            "value": 34585,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Deep nested path sort (Deep path)",
            "value": 98021,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 24781,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Custom callback function sort (SortKeyFn)",
            "value": 117721,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With explicit collator instance",
            "value": 15335,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With custom sensitivity options (Cache key generation)",
            "value": 15011,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Simple property sort (String path)",
            "value": 161,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Multi-criteria sort (Multi-keys)",
            "value": 234,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Deep nested path sort (Deep path)",
            "value": 579,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 165,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Custom callback function sort (SortKeyFn)",
            "value": 732,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With explicit collator instance",
            "value": 104,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With custom sensitivity options (Cache key generation)",
            "value": 104,
            "unit": "hz"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "committer": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "id": "f98c8c009827ec51302272e2c5389cc104177a8d",
          "message": "chore(deps-dev): bump typescript-eslint from 8.63.0 to 8.65.0",
          "timestamp": "2026-07-11T17:17:38Z",
          "url": "https://github.com/GabrielleMi/dev-vault/pull/49/commits/f98c8c009827ec51302272e2c5389cc104177a8d"
        },
        "date": 1784939686921,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "test/object.bench.ts > getEntry() > Simple access (1 level)",
            "value": 9772154,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep nested path (4 levels)",
            "value": 6874359,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Array access",
            "value": 7425705,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep complex mixed path",
            "value": 6716238,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Early failure (Non-existent path in the middle)",
            "value": 7711924,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Edge case (Empty string key)",
            "value": 14616473,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Simple key",
            "value": 85802,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Deep path (3 levels)",
            "value": 49989,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Fuzzy Match - Threshold 0.8",
            "value": 34860,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Multi-term Search - Exact match",
            "value": 78601,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Case Sensitive scan",
            "value": 114635,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Normalized scan",
            "value": 72676,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Simple key",
            "value": 743,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Deep path (3 levels)",
            "value": 501,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Fuzzy Match - Threshold 0.8",
            "value": 325,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Multi-term Search - Exact match",
            "value": 770,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Case Sensitive scan",
            "value": 1155,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Normalized scan",
            "value": 680,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Simple property sort (String path)",
            "value": 31592,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Multi-criteria sort (Multi-keys)",
            "value": 45245,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Deep nested path sort (Deep path)",
            "value": 127273,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 31108,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Custom callback function sort (SortKeyFn)",
            "value": 162204,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With explicit collator instance",
            "value": 18972,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With custom sensitivity options (Cache key generation)",
            "value": 18915,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Simple property sort (String path)",
            "value": 198,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Multi-criteria sort (Multi-keys)",
            "value": 294,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Deep nested path sort (Deep path)",
            "value": 755,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 202,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Custom callback function sort (SortKeyFn)",
            "value": 1078,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With explicit collator instance",
            "value": 134,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With custom sensitivity options (Cache key generation)",
            "value": 133,
            "unit": "hz"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "committer": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "id": "43ed6871195d3457eae11011f140a6258364b8cb",
          "message": "chore(deps-dev): bump eslint-plugin-jsdoc from 63.0.13 to 63.2.2",
          "timestamp": "2026-07-11T17:17:38Z",
          "url": "https://github.com/GabrielleMi/dev-vault/pull/50/commits/43ed6871195d3457eae11011f140a6258364b8cb"
        },
        "date": 1784939705226,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "test/object.bench.ts > getEntry() > Simple access (1 level)",
            "value": 8982807,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep nested path (4 levels)",
            "value": 6468688,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Array access",
            "value": 6960469,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep complex mixed path",
            "value": 6382132,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Early failure (Non-existent path in the middle)",
            "value": 7312054,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Edge case (Empty string key)",
            "value": 13569093,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Simple key",
            "value": 88872,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Deep path (3 levels)",
            "value": 48811,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Fuzzy Match - Threshold 0.8",
            "value": 32346,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Multi-term Search - Exact match",
            "value": 74767,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Case Sensitive scan",
            "value": 111192,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Normalized scan",
            "value": 74273,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Simple key",
            "value": 700,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Deep path (3 levels)",
            "value": 474,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Fuzzy Match - Threshold 0.8",
            "value": 305,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Multi-term Search - Exact match",
            "value": 730,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Case Sensitive scan",
            "value": 1129,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Normalized scan",
            "value": 699,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Simple property sort (String path)",
            "value": 26121,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Multi-criteria sort (Multi-keys)",
            "value": 42115,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Deep nested path sort (Deep path)",
            "value": 119431,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 28976,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Custom callback function sort (SortKeyFn)",
            "value": 153980,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With explicit collator instance",
            "value": 17916,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With custom sensitivity options (Cache key generation)",
            "value": 17852,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Simple property sort (String path)",
            "value": 184,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Multi-criteria sort (Multi-keys)",
            "value": 271,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Deep nested path sort (Deep path)",
            "value": 710,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 187,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Custom callback function sort (SortKeyFn)",
            "value": 1017,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With explicit collator instance",
            "value": 123,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With custom sensitivity options (Cache key generation)",
            "value": 123,
            "unit": "hz"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "committer": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "id": "0dc62d670205405a3d5b3360bd7a09d13307495e",
          "message": "chore(deps): bump shell-quote from 1.8.4 to 1.9.0",
          "timestamp": "2026-07-11T17:17:38Z",
          "url": "https://github.com/GabrielleMi/dev-vault/pull/51/commits/0dc62d670205405a3d5b3360bd7a09d13307495e"
        },
        "date": 1785019152677,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "test/object.bench.ts > getEntry() > Simple access (1 level)",
            "value": 7028044,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep nested path (4 levels)",
            "value": 5619531,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Array access",
            "value": 5813837,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep complex mixed path",
            "value": 5277241,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Early failure (Non-existent path in the middle)",
            "value": 6068504,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Edge case (Empty string key)",
            "value": 9830355,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Simple key",
            "value": 66088,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Deep path (3 levels)",
            "value": 40502,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Fuzzy Match - Threshold 0.8",
            "value": 27792,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Multi-term Search - Exact match",
            "value": 64842,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Case Sensitive scan",
            "value": 94830,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Normalized scan",
            "value": 60227,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Simple key",
            "value": 591,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Deep path (3 levels)",
            "value": 396,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Fuzzy Match - Threshold 0.8",
            "value": 252,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Multi-term Search - Exact match",
            "value": 619,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Case Sensitive scan",
            "value": 924,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Normalized scan",
            "value": 562,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Simple property sort (String path)",
            "value": 26758,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Multi-criteria sort (Multi-keys)",
            "value": 37184,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Deep nested path sort (Deep path)",
            "value": 99313,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 26327,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Custom callback function sort (SortKeyFn)",
            "value": 113216,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With explicit collator instance",
            "value": 17268,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With custom sensitivity options (Cache key generation)",
            "value": 16854,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Simple property sort (String path)",
            "value": 166,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Multi-criteria sort (Multi-keys)",
            "value": 243,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Deep nested path sort (Deep path)",
            "value": 579,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 166,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Custom callback function sort (SortKeyFn)",
            "value": 722,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With explicit collator instance",
            "value": 112,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With custom sensitivity options (Cache key generation)",
            "value": 112,
            "unit": "hz"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "committer": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "id": "71c4af158834dd1a9db70c4efb74417e2e6ecc8c",
          "message": "chore(deps-dev): bump eslint-plugin-jsdoc from 63.0.13 to 63.3.2",
          "timestamp": "2026-07-11T17:17:38Z",
          "url": "https://github.com/GabrielleMi/dev-vault/pull/52/commits/71c4af158834dd1a9db70c4efb74417e2e6ecc8c"
        },
        "date": 1785544608578,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "test/object.bench.ts > getEntry() > Simple access (1 level)",
            "value": 6895054,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep nested path (4 levels)",
            "value": 4973500,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Array access",
            "value": 5300680,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep complex mixed path",
            "value": 4759634,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Early failure (Non-existent path in the middle)",
            "value": 5601684,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Edge case (Empty string key)",
            "value": 10489058,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Simple key",
            "value": 66577,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Deep path (3 levels)",
            "value": 34735,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Fuzzy Match - Threshold 0.8",
            "value": 23470,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Multi-term Search - Exact match",
            "value": 56423,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Case Sensitive scan",
            "value": 85466,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Normalized scan",
            "value": 57921,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Simple key",
            "value": 559,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Deep path (3 levels)",
            "value": 350,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Fuzzy Match - Threshold 0.8",
            "value": 218,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Multi-term Search - Exact match",
            "value": 529,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Case Sensitive scan",
            "value": 831,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Normalized scan",
            "value": 518,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Simple property sort (String path)",
            "value": 22368,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Multi-criteria sort (Multi-keys)",
            "value": 33398,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Deep nested path sort (Deep path)",
            "value": 96182,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 24834,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Custom callback function sort (SortKeyFn)",
            "value": 117659,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With explicit collator instance",
            "value": 15316,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With custom sensitivity options (Cache key generation)",
            "value": 14887,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Simple property sort (String path)",
            "value": 161,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Multi-criteria sort (Multi-keys)",
            "value": 232,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Deep nested path sort (Deep path)",
            "value": 568,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 164,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Custom callback function sort (SortKeyFn)",
            "value": 737,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With explicit collator instance",
            "value": 100,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With custom sensitivity options (Cache key generation)",
            "value": 104,
            "unit": "hz"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "committer": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "id": "b72f70a6d857775c38500edd824e7b5d091747f8",
          "message": "chore(deps-dev): bump @types/node from 26.1.1 to 26.1.2",
          "timestamp": "2026-07-11T17:17:38Z",
          "url": "https://github.com/GabrielleMi/dev-vault/pull/53/commits/b72f70a6d857775c38500edd824e7b5d091747f8"
        },
        "date": 1785544613336,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "test/object.bench.ts > getEntry() > Simple access (1 level)",
            "value": 6736805,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep nested path (4 levels)",
            "value": 5178998,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Array access",
            "value": 5249381,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep complex mixed path",
            "value": 4795483,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Early failure (Non-existent path in the middle)",
            "value": 5807129,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Edge case (Empty string key)",
            "value": 10611344,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Simple key",
            "value": 60253,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Deep path (3 levels)",
            "value": 33478,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Fuzzy Match - Threshold 0.8",
            "value": 24800,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Multi-term Search - Exact match",
            "value": 58060,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Case Sensitive scan",
            "value": 88200,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Normalized scan",
            "value": 53061,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Simple key",
            "value": 502,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Deep path (3 levels)",
            "value": 339,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Fuzzy Match - Threshold 0.8",
            "value": 225,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Multi-term Search - Exact match",
            "value": 554,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Case Sensitive scan",
            "value": 837,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Normalized scan",
            "value": 482,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Simple property sort (String path)",
            "value": 25160,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Multi-criteria sort (Multi-keys)",
            "value": 33781,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Deep nested path sort (Deep path)",
            "value": 96555,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 24238,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Custom callback function sort (SortKeyFn)",
            "value": 117112,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With explicit collator instance",
            "value": 15260,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With custom sensitivity options (Cache key generation)",
            "value": 14962,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Simple property sort (String path)",
            "value": 161,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Multi-criteria sort (Multi-keys)",
            "value": 229,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Deep nested path sort (Deep path)",
            "value": 581,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 161,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Custom callback function sort (SortKeyFn)",
            "value": 720,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With explicit collator instance",
            "value": 103,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With custom sensitivity options (Cache key generation)",
            "value": 103,
            "unit": "hz"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "committer": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "id": "39f5b0eac7a8d3f08b3a0d5874ca0c48a44cd6b1",
          "message": "chore(deps-dev): bump globals from 17.7.0 to 17.8.0",
          "timestamp": "2026-07-11T17:17:38Z",
          "url": "https://github.com/GabrielleMi/dev-vault/pull/54/commits/39f5b0eac7a8d3f08b3a0d5874ca0c48a44cd6b1"
        },
        "date": 1785544625939,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "test/object.bench.ts > getEntry() > Simple access (1 level)",
            "value": 6722881,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep nested path (4 levels)",
            "value": 5132610,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Array access",
            "value": 5224002,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep complex mixed path",
            "value": 4648849,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Early failure (Non-existent path in the middle)",
            "value": 5714455,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Edge case (Empty string key)",
            "value": 10469893,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Simple key",
            "value": 66288,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Deep path (3 levels)",
            "value": 34493,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Fuzzy Match - Threshold 0.8",
            "value": 23540,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Multi-term Search - Exact match",
            "value": 56449,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Case Sensitive scan",
            "value": 82171,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Normalized scan",
            "value": 55881,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Simple key",
            "value": 614,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Deep path (3 levels)",
            "value": 343,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Fuzzy Match - Threshold 0.8",
            "value": 219,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Multi-term Search - Exact match",
            "value": 522,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Case Sensitive scan",
            "value": 780,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Normalized scan",
            "value": 513,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Simple property sort (String path)",
            "value": 24664,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Multi-criteria sort (Multi-keys)",
            "value": 34208,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Deep nested path sort (Deep path)",
            "value": 94940,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 24342,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Custom callback function sort (SortKeyFn)",
            "value": 117030,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With explicit collator instance",
            "value": 15352,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With custom sensitivity options (Cache key generation)",
            "value": 15065,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Simple property sort (String path)",
            "value": 157,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Multi-criteria sort (Multi-keys)",
            "value": 231,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Deep nested path sort (Deep path)",
            "value": 571,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 159,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Custom callback function sort (SortKeyFn)",
            "value": 720,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With explicit collator instance",
            "value": 104,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With custom sensitivity options (Cache key generation)",
            "value": 104,
            "unit": "hz"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "committer": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "id": "468ef909eccb4b1fad9433e1fc7f27532ad3b13a",
          "message": "chore(deps): bump postcss from 8.5.16 to 8.5.25",
          "timestamp": "2026-07-11T17:17:38Z",
          "url": "https://github.com/GabrielleMi/dev-vault/pull/55/commits/468ef909eccb4b1fad9433e1fc7f27532ad3b13a"
        },
        "date": 1785645886001,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "test/object.bench.ts > getEntry() > Simple access (1 level)",
            "value": 6706790,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep nested path (4 levels)",
            "value": 5076391,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Array access",
            "value": 5208879,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep complex mixed path",
            "value": 4664510,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Early failure (Non-existent path in the middle)",
            "value": 5602448,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Edge case (Empty string key)",
            "value": 10608297,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Simple key",
            "value": 61721,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Deep path (3 levels)",
            "value": 33322,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Fuzzy Match - Threshold 0.8",
            "value": 24636,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Multi-term Search - Exact match",
            "value": 58001,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Case Sensitive scan",
            "value": 87029,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Normalized scan",
            "value": 49216,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Simple key",
            "value": 482,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Deep path (3 levels)",
            "value": 337,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Fuzzy Match - Threshold 0.8",
            "value": 224,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Multi-term Search - Exact match",
            "value": 545,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Case Sensitive scan",
            "value": 825,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Normalized scan",
            "value": 457,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Simple property sort (String path)",
            "value": 23156,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Multi-criteria sort (Multi-keys)",
            "value": 34579,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Deep nested path sort (Deep path)",
            "value": 97166,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 24506,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Custom callback function sort (SortKeyFn)",
            "value": 117660,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With explicit collator instance",
            "value": 15075,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With custom sensitivity options (Cache key generation)",
            "value": 14969,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Simple property sort (String path)",
            "value": 160,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Multi-criteria sort (Multi-keys)",
            "value": 234,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Deep nested path sort (Deep path)",
            "value": 581,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 164,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Custom callback function sort (SortKeyFn)",
            "value": 730,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With explicit collator instance",
            "value": 103,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With custom sensitivity options (Cache key generation)",
            "value": 103,
            "unit": "hz"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "committer": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "id": "9c1a97ab7074ad80c860d82221cd55513c173349",
          "message": "chore(deps-dev): bump globals from 17.7.0 to 17.9.0",
          "timestamp": "2026-07-11T17:17:38Z",
          "url": "https://github.com/GabrielleMi/dev-vault/pull/56/commits/9c1a97ab7074ad80c860d82221cd55513c173349"
        },
        "date": 1786149265558,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "test/object.bench.ts > getEntry() > Simple access (1 level)",
            "value": 7124849,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep nested path (4 levels)",
            "value": 5356081,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Array access",
            "value": 5822299,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep complex mixed path",
            "value": 5267379,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Early failure (Non-existent path in the middle)",
            "value": 5885773,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Edge case (Empty string key)",
            "value": 10231488,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Simple key",
            "value": 54286,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Deep path (3 levels)",
            "value": 38743,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Fuzzy Match - Threshold 0.8",
            "value": 29195,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Multi-term Search - Exact match",
            "value": 69276,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Case Sensitive scan",
            "value": 88733,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Normalized scan",
            "value": 61548,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Simple key",
            "value": 578,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Deep path (3 levels)",
            "value": 393,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Fuzzy Match - Threshold 0.8",
            "value": 263,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Multi-term Search - Exact match",
            "value": 644,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Case Sensitive scan",
            "value": 870,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Normalized scan",
            "value": 590,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Simple property sort (String path)",
            "value": 26891,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Multi-criteria sort (Multi-keys)",
            "value": 37240,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Deep nested path sort (Deep path)",
            "value": 101504,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 26541,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Custom callback function sort (SortKeyFn)",
            "value": 116293,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With explicit collator instance",
            "value": 17282,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With custom sensitivity options (Cache key generation)",
            "value": 17013,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Simple property sort (String path)",
            "value": 168,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Multi-criteria sort (Multi-keys)",
            "value": 241,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Deep nested path sort (Deep path)",
            "value": 601,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 170,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Custom callback function sort (SortKeyFn)",
            "value": 723,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With explicit collator instance",
            "value": 111,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With custom sensitivity options (Cache key generation)",
            "value": 112,
            "unit": "hz"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "committer": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "id": "32968ee79f57c43cc78c99c2f7f96fe405668b92",
          "message": "chore(deps-dev): bump eslint-plugin-jsdoc from 63.0.13 to 63.3.3",
          "timestamp": "2026-07-11T17:17:38Z",
          "url": "https://github.com/GabrielleMi/dev-vault/pull/57/commits/32968ee79f57c43cc78c99c2f7f96fe405668b92"
        },
        "date": 1786149287675,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "test/object.bench.ts > getEntry() > Simple access (1 level)",
            "value": 8663973,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep nested path (4 levels)",
            "value": 5827516,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Array access",
            "value": 6292038,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep complex mixed path",
            "value": 5849304,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Early failure (Non-existent path in the middle)",
            "value": 6775947,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Edge case (Empty string key)",
            "value": 12576110,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Simple key",
            "value": 76200,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Deep path (3 levels)",
            "value": 43198,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Fuzzy Match - Threshold 0.8",
            "value": 31167,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Multi-term Search - Exact match",
            "value": 67191,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Case Sensitive scan",
            "value": 101866,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Normalized scan",
            "value": 68084,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Simple key",
            "value": 649,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Deep path (3 levels)",
            "value": 439,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Fuzzy Match - Threshold 0.8",
            "value": 291,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Multi-term Search - Exact match",
            "value": 686,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Case Sensitive scan",
            "value": 1059,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Normalized scan",
            "value": 660,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Simple property sort (String path)",
            "value": 25775,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Multi-criteria sort (Multi-keys)",
            "value": 37662,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Deep nested path sort (Deep path)",
            "value": 110088,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 27187,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Custom callback function sort (SortKeyFn)",
            "value": 138991,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With explicit collator instance",
            "value": 16730,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With custom sensitivity options (Cache key generation)",
            "value": 16439,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Simple property sort (String path)",
            "value": 169,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Multi-criteria sort (Multi-keys)",
            "value": 259,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Deep nested path sort (Deep path)",
            "value": 651,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 179,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Custom callback function sort (SortKeyFn)",
            "value": 952,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With explicit collator instance",
            "value": 115,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With custom sensitivity options (Cache key generation)",
            "value": 114,
            "unit": "hz"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "committer": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "id": "fb475a78f1e6b90ae72efb72bb4a0ae42a9de432",
          "message": "chore(deps-dev): bump typescript-eslint from 8.63.0 to 8.66.0",
          "timestamp": "2026-07-11T17:17:38Z",
          "url": "https://github.com/GabrielleMi/dev-vault/pull/58/commits/fb475a78f1e6b90ae72efb72bb4a0ae42a9de432"
        },
        "date": 1786149308577,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "test/object.bench.ts > getEntry() > Simple access (1 level)",
            "value": 7218770,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep nested path (4 levels)",
            "value": 5580317,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Array access",
            "value": 5977951,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep complex mixed path",
            "value": 5399200,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Early failure (Non-existent path in the middle)",
            "value": 6175544,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Edge case (Empty string key)",
            "value": 10827346,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Simple key",
            "value": 66034,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Deep path (3 levels)",
            "value": 39020,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Fuzzy Match - Threshold 0.8",
            "value": 28931,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Multi-term Search - Exact match",
            "value": 62474,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Case Sensitive scan",
            "value": 87387,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Normalized scan",
            "value": 62193,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Simple key",
            "value": 581,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Deep path (3 levels)",
            "value": 385,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Fuzzy Match - Threshold 0.8",
            "value": 264,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Multi-term Search - Exact match",
            "value": 589,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Case Sensitive scan",
            "value": 867,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Normalized scan",
            "value": 583,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Simple property sort (String path)",
            "value": 24885,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Multi-criteria sort (Multi-keys)",
            "value": 36874,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Deep nested path sort (Deep path)",
            "value": 99254,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 26435,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Custom callback function sort (SortKeyFn)",
            "value": 117042,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With explicit collator instance",
            "value": 16877,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With custom sensitivity options (Cache key generation)",
            "value": 16693,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Simple property sort (String path)",
            "value": 167,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Multi-criteria sort (Multi-keys)",
            "value": 242,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Deep nested path sort (Deep path)",
            "value": 597,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 169,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Custom callback function sort (SortKeyFn)",
            "value": 720,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With explicit collator instance",
            "value": 110,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With custom sensitivity options (Cache key generation)",
            "value": 110,
            "unit": "hz"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "committer": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "id": "6e13a5875a5d9890ea1c3be031a1e3bc3e744066",
          "message": "chore(deps-dev): bump @types/node from 26.1.1 to 26.2.0",
          "timestamp": "2026-07-11T17:17:38Z",
          "url": "https://github.com/GabrielleMi/dev-vault/pull/59/commits/6e13a5875a5d9890ea1c3be031a1e3bc3e744066"
        },
        "date": 1786754080883,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "test/object.bench.ts > getEntry() > Simple access (1 level)",
            "value": 6953648,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep nested path (4 levels)",
            "value": 5512562,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Array access",
            "value": 5538715,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep complex mixed path",
            "value": 5024079,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Early failure (Non-existent path in the middle)",
            "value": 5776335,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Edge case (Empty string key)",
            "value": 10678649,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Simple key",
            "value": 57523,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Deep path (3 levels)",
            "value": 38319,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Fuzzy Match - Threshold 0.8",
            "value": 23610,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Multi-term Search - Exact match",
            "value": 58633,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Case Sensitive scan",
            "value": 88971,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Normalized scan",
            "value": 59404,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Simple key",
            "value": 478,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Deep path (3 levels)",
            "value": 386,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Fuzzy Match - Threshold 0.8",
            "value": 220,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Multi-term Search - Exact match",
            "value": 562,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Case Sensitive scan",
            "value": 859,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Normalized scan",
            "value": 557,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Simple property sort (String path)",
            "value": 25552,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Multi-criteria sort (Multi-keys)",
            "value": 35407,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Deep nested path sort (Deep path)",
            "value": 97223,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 24784,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Custom callback function sort (SortKeyFn)",
            "value": 117472,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With explicit collator instance",
            "value": 15157,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With custom sensitivity options (Cache key generation)",
            "value": 14866,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Simple property sort (String path)",
            "value": 161,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Multi-criteria sort (Multi-keys)",
            "value": 234,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Deep nested path sort (Deep path)",
            "value": 563,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 158,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Custom callback function sort (SortKeyFn)",
            "value": 747,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With explicit collator instance",
            "value": 97,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With custom sensitivity options (Cache key generation)",
            "value": 97,
            "unit": "hz"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "committer": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "id": "169efd646e6ff67c7f66502e7892fa637402ff10",
          "message": "chore(deps-dev): bump globals from 17.7.0 to 17.10.0",
          "timestamp": "2026-07-11T17:17:38Z",
          "url": "https://github.com/GabrielleMi/dev-vault/pull/60/commits/169efd646e6ff67c7f66502e7892fa637402ff10"
        },
        "date": 1786754099100,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "test/object.bench.ts > getEntry() > Simple access (1 level)",
            "value": 10019036,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep nested path (4 levels)",
            "value": 7147370,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Array access",
            "value": 7799365,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep complex mixed path",
            "value": 7030199,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Early failure (Non-existent path in the middle)",
            "value": 8365535,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Edge case (Empty string key)",
            "value": 14217324,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Simple key",
            "value": 100347,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Deep path (3 levels)",
            "value": 51468,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Fuzzy Match - Threshold 0.8",
            "value": 35577,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Multi-term Search - Exact match",
            "value": 83242,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Case Sensitive scan",
            "value": 127267,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Normalized scan",
            "value": 82023,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Simple key",
            "value": 799,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Deep path (3 levels)",
            "value": 501,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Fuzzy Match - Threshold 0.8",
            "value": 332,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Multi-term Search - Exact match",
            "value": 827,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Case Sensitive scan",
            "value": 1282,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Normalized scan",
            "value": 799,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Simple property sort (String path)",
            "value": 32050,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Multi-criteria sort (Multi-keys)",
            "value": 46277,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Deep nested path sort (Deep path)",
            "value": 127696,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 30009,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Custom callback function sort (SortKeyFn)",
            "value": 171326,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With explicit collator instance",
            "value": 19962,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With custom sensitivity options (Cache key generation)",
            "value": 19912,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Simple property sort (String path)",
            "value": 196,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Multi-criteria sort (Multi-keys)",
            "value": 296,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Deep nested path sort (Deep path)",
            "value": 757,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 199,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Custom callback function sort (SortKeyFn)",
            "value": 1109,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With explicit collator instance",
            "value": 138,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With custom sensitivity options (Cache key generation)",
            "value": 138,
            "unit": "hz"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "committer": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "id": "500add7beeca9d9c47359d91ca439bc5a1750645",
          "message": "chore(deps-dev): bump eslint from 10.7.0 to 10.8.1",
          "timestamp": "2026-07-11T17:17:38Z",
          "url": "https://github.com/GabrielleMi/dev-vault/pull/61/commits/500add7beeca9d9c47359d91ca439bc5a1750645"
        },
        "date": 1786754113881,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "test/object.bench.ts > getEntry() > Simple access (1 level)",
            "value": 6997139,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep nested path (4 levels)",
            "value": 5182228,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Array access",
            "value": 5620837,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep complex mixed path",
            "value": 5053417,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Early failure (Non-existent path in the middle)",
            "value": 5685565,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Edge case (Empty string key)",
            "value": 10773645,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Simple key",
            "value": 63701,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Deep path (3 levels)",
            "value": 32874,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Fuzzy Match - Threshold 0.8",
            "value": 23351,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Multi-term Search - Exact match",
            "value": 59069,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Case Sensitive scan",
            "value": 87556,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Normalized scan",
            "value": 59348,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Simple key",
            "value": 545,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Deep path (3 levels)",
            "value": 334,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Fuzzy Match - Threshold 0.8",
            "value": 221,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Multi-term Search - Exact match",
            "value": 542,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Case Sensitive scan",
            "value": 831,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Normalized scan",
            "value": 561,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Simple property sort (String path)",
            "value": 24426,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Multi-criteria sort (Multi-keys)",
            "value": 36691,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Deep nested path sort (Deep path)",
            "value": 97272,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 24133,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Custom callback function sort (SortKeyFn)",
            "value": 116909,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With explicit collator instance",
            "value": 16066,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With custom sensitivity options (Cache key generation)",
            "value": 15820,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Simple property sort (String path)",
            "value": 161,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Multi-criteria sort (Multi-keys)",
            "value": 242,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Deep nested path sort (Deep path)",
            "value": 571,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 159,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Custom callback function sort (SortKeyFn)",
            "value": 732,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With explicit collator instance",
            "value": 108,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With custom sensitivity options (Cache key generation)",
            "value": 107,
            "unit": "hz"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "committer": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "id": "02d9998af363bc628c10e3d33d163365a778949d",
          "message": "chore(deps-dev): bump typescript-eslint from 8.63.0 to 8.67.0",
          "timestamp": "2026-07-11T17:17:38Z",
          "url": "https://github.com/GabrielleMi/dev-vault/pull/62/commits/02d9998af363bc628c10e3d33d163365a778949d"
        },
        "date": 1786754118805,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "test/object.bench.ts > getEntry() > Simple access (1 level)",
            "value": 9388966,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep nested path (4 levels)",
            "value": 7500964,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Array access",
            "value": 7781413,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep complex mixed path",
            "value": 7069996,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Early failure (Non-existent path in the middle)",
            "value": 8063189,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Edge case (Empty string key)",
            "value": 13628320,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Simple key",
            "value": 82323,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Deep path (3 levels)",
            "value": 48874,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Fuzzy Match - Threshold 0.8",
            "value": 37439,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Multi-term Search - Exact match",
            "value": 86555,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Case Sensitive scan",
            "value": 111566,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Normalized scan",
            "value": 77255,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Simple key",
            "value": 737,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Deep path (3 levels)",
            "value": 504,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Fuzzy Match - Threshold 0.8",
            "value": 340,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Multi-term Search - Exact match",
            "value": 826,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Case Sensitive scan",
            "value": 1104,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Normalized scan",
            "value": 741,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Simple property sort (String path)",
            "value": 34264,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Multi-criteria sort (Multi-keys)",
            "value": 46950,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Deep nested path sort (Deep path)",
            "value": 123144,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 34189,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Custom callback function sort (SortKeyFn)",
            "value": 149108,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With explicit collator instance",
            "value": 22523,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With custom sensitivity options (Cache key generation)",
            "value": 22210,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Simple property sort (String path)",
            "value": 213,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Multi-criteria sort (Multi-keys)",
            "value": 308,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Deep nested path sort (Deep path)",
            "value": 760,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 216,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Custom callback function sort (SortKeyFn)",
            "value": 932,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With explicit collator instance",
            "value": 145,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With custom sensitivity options (Cache key generation)",
            "value": 145,
            "unit": "hz"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "committer": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "id": "9c3ffaea0f6e48268477f5f0e95bc362b9afd9cd",
          "message": "chore(deps-dev): bump globals from 17.7.0 to 17.11.0",
          "timestamp": "2026-07-11T17:17:38Z",
          "url": "https://github.com/GabrielleMi/dev-vault/pull/63/commits/9c3ffaea0f6e48268477f5f0e95bc362b9afd9cd"
        },
        "date": 1787358905350,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "test/object.bench.ts > getEntry() > Simple access (1 level)",
            "value": 9559399,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep nested path (4 levels)",
            "value": 7486658,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Array access",
            "value": 7736561,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep complex mixed path",
            "value": 6843679,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Early failure (Non-existent path in the middle)",
            "value": 8175885,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Edge case (Empty string key)",
            "value": 14280042,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Simple key",
            "value": 83987,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Deep path (3 levels)",
            "value": 49457,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Fuzzy Match - Threshold 0.8",
            "value": 33867,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Multi-term Search - Exact match",
            "value": 73118,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Case Sensitive scan",
            "value": 124817,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Normalized scan",
            "value": 79662,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Simple key",
            "value": 740,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Deep path (3 levels)",
            "value": 478,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Fuzzy Match - Threshold 0.8",
            "value": 314,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Multi-term Search - Exact match",
            "value": 761,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Case Sensitive scan",
            "value": 1251,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Normalized scan",
            "value": 725,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Simple property sort (String path)",
            "value": 30889,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Multi-criteria sort (Multi-keys)",
            "value": 44059,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Deep nested path sort (Deep path)",
            "value": 120691,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 28797,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Custom callback function sort (SortKeyFn)",
            "value": 156408,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With explicit collator instance",
            "value": 19430,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With custom sensitivity options (Cache key generation)",
            "value": 18514,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Simple property sort (String path)",
            "value": 182,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Multi-criteria sort (Multi-keys)",
            "value": 278,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Deep nested path sort (Deep path)",
            "value": 726,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 178,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Custom callback function sort (SortKeyFn)",
            "value": 1019,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With explicit collator instance",
            "value": 133,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With custom sensitivity options (Cache key generation)",
            "value": 132,
            "unit": "hz"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "committer": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "id": "d852a7c5f417bf9c1e0c6608ef8225409368cf6c",
          "message": "chore(deps-dev): bump concurrently from 10.0.3 to 10.0.5",
          "timestamp": "2026-07-11T17:17:38Z",
          "url": "https://github.com/GabrielleMi/dev-vault/pull/64/commits/d852a7c5f417bf9c1e0c6608ef8225409368cf6c"
        },
        "date": 1787358910272,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "test/object.bench.ts > getEntry() > Simple access (1 level)",
            "value": 7023802,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep nested path (4 levels)",
            "value": 5106207,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Array access",
            "value": 5462345,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep complex mixed path",
            "value": 5014492,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Early failure (Non-existent path in the middle)",
            "value": 5495459,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Edge case (Empty string key)",
            "value": 10747323,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Simple key",
            "value": 56896,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Deep path (3 levels)",
            "value": 34345,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Fuzzy Match - Threshold 0.8",
            "value": 23641,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Multi-term Search - Exact match",
            "value": 55611,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Case Sensitive scan",
            "value": 90395,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Normalized scan",
            "value": 52038,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Simple key",
            "value": 499,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Deep path (3 levels)",
            "value": 345,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Fuzzy Match - Threshold 0.8",
            "value": 213,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Multi-term Search - Exact match",
            "value": 529,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Case Sensitive scan",
            "value": 873,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Normalized scan",
            "value": 465,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Simple property sort (String path)",
            "value": 25322,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Multi-criteria sort (Multi-keys)",
            "value": 36523,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Deep nested path sort (Deep path)",
            "value": 97757,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 23987,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Custom callback function sort (SortKeyFn)",
            "value": 117043,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With explicit collator instance",
            "value": 16138,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With custom sensitivity options (Cache key generation)",
            "value": 15881,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Simple property sort (String path)",
            "value": 164,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Multi-criteria sort (Multi-keys)",
            "value": 244,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Deep nested path sort (Deep path)",
            "value": 577,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 159,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Custom callback function sort (SortKeyFn)",
            "value": 748,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With explicit collator instance",
            "value": 107,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With custom sensitivity options (Cache key generation)",
            "value": 108,
            "unit": "hz"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "committer": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "id": "9030c1f18235b4a8c61d943e60d820f611286262",
          "message": "chore(deps-dev): bump @vitest/coverage-v8 from 4.1.10 to 4.1.11",
          "timestamp": "2026-07-11T17:17:38Z",
          "url": "https://github.com/GabrielleMi/dev-vault/pull/65/commits/9030c1f18235b4a8c61d943e60d820f611286262"
        },
        "date": 1787358924090,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "test/object.bench.ts > getEntry() > Simple access (1 level)",
            "value": 7187570,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep nested path (4 levels)",
            "value": 5707037,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Array access",
            "value": 5949900,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep complex mixed path",
            "value": 5245007,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Early failure (Non-existent path in the middle)",
            "value": 6029562,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Edge case (Empty string key)",
            "value": 10594975,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Simple key",
            "value": 64131,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Deep path (3 levels)",
            "value": 38634,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Fuzzy Match - Threshold 0.8",
            "value": 28766,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Multi-term Search - Exact match",
            "value": 65712,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Case Sensitive scan",
            "value": 89745,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Normalized scan",
            "value": 58320,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Simple key",
            "value": 588,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Deep path (3 levels)",
            "value": 403,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Fuzzy Match - Threshold 0.8",
            "value": 252,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Multi-term Search - Exact match",
            "value": 622,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Case Sensitive scan",
            "value": 876,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Normalized scan",
            "value": 550,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Simple property sort (String path)",
            "value": 26467,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Multi-criteria sort (Multi-keys)",
            "value": 36235,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Deep nested path sort (Deep path)",
            "value": 99062,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 26227,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Custom callback function sort (SortKeyFn)",
            "value": 116687,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With explicit collator instance",
            "value": 17212,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With custom sensitivity options (Cache key generation)",
            "value": 16903,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Simple property sort (String path)",
            "value": 166,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Multi-criteria sort (Multi-keys)",
            "value": 241,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Deep nested path sort (Deep path)",
            "value": 590,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 167,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Custom callback function sort (SortKeyFn)",
            "value": 717,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With explicit collator instance",
            "value": 113,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With custom sensitivity options (Cache key generation)",
            "value": 113,
            "unit": "hz"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "committer": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "id": "ccfab80f8c862307c35236a8a9f016cc6448a1f2",
          "message": "feat(core): add number utility fn",
          "timestamp": "2026-08-22T18:45:12Z",
          "url": "https://github.com/GabrielleMi/dev-vault/pull/66/commits/ccfab80f8c862307c35236a8a9f016cc6448a1f2"
        },
        "date": 1787425530586,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "test/object.bench.ts > getEntry() > Simple access (1 level)",
            "value": 9092397,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep nested path (4 levels)",
            "value": 7154907,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Array access",
            "value": 7560806,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep complex mixed path",
            "value": 6900280,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Early failure (Non-existent path in the middle)",
            "value": 7661351,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Edge case (Empty string key)",
            "value": 13632139,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Simple key",
            "value": 94400,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Deep path (3 levels)",
            "value": 51430,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Fuzzy Match - Threshold 0.8",
            "value": 36958,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Multi-term Search - Exact match",
            "value": 88590,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Case Sensitive scan",
            "value": 122793,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Normalized scan",
            "value": 78410,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Simple key",
            "value": 823,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Deep path (3 levels)",
            "value": 498,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Fuzzy Match - Threshold 0.8",
            "value": 343,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Multi-term Search - Exact match",
            "value": 854,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Case Sensitive scan",
            "value": 1209,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Normalized scan",
            "value": 749,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Simple property sort (String path)",
            "value": 33708,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Multi-criteria sort (Multi-keys)",
            "value": 47142,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Deep nested path sort (Deep path)",
            "value": 126122,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 32863,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Custom callback function sort (SortKeyFn)",
            "value": 144586,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With explicit collator instance",
            "value": 22407,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With custom sensitivity options (Cache key generation)",
            "value": 21924,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Simple property sort (String path)",
            "value": 210,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Multi-criteria sort (Multi-keys)",
            "value": 311,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Deep nested path sort (Deep path)",
            "value": 764,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 215,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Custom callback function sort (SortKeyFn)",
            "value": 923,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With explicit collator instance",
            "value": 146,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With custom sensitivity options (Cache key generation)",
            "value": 146,
            "unit": "hz"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "committer": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "id": "a015fcce20e806cb9ad2668343031b0b2b4250fc",
          "message": "chore(deps-dev): bump eslint from 10.9.0 to 10.9.1",
          "timestamp": "2026-08-22T19:09:53Z",
          "url": "https://github.com/GabrielleMi/dev-vault/pull/67/commits/a015fcce20e806cb9ad2668343031b0b2b4250fc"
        },
        "date": 1787963660978,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "test/object.bench.ts > getEntry() > Simple access (1 level)",
            "value": 7069617,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep nested path (4 levels)",
            "value": 5542686,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Array access",
            "value": 5850482,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep complex mixed path",
            "value": 5308482,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Early failure (Non-existent path in the middle)",
            "value": 5925954,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Edge case (Empty string key)",
            "value": 10256259,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Simple key",
            "value": 65750,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Deep path (3 levels)",
            "value": 38685,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Fuzzy Match - Threshold 0.8",
            "value": 28807,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Multi-term Search - Exact match",
            "value": 64550,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Case Sensitive scan",
            "value": 88358,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Normalized scan",
            "value": 61643,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Simple key",
            "value": 571,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Deep path (3 levels)",
            "value": 386,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Fuzzy Match - Threshold 0.8",
            "value": 257,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Multi-term Search - Exact match",
            "value": 625,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Case Sensitive scan",
            "value": 871,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Normalized scan",
            "value": 558,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Simple property sort (String path)",
            "value": 24432,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Multi-criteria sort (Multi-keys)",
            "value": 36636,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Deep nested path sort (Deep path)",
            "value": 99220,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 25935,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Custom callback function sort (SortKeyFn)",
            "value": 112898,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With explicit collator instance",
            "value": 17628,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With custom sensitivity options (Cache key generation)",
            "value": 17211,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Simple property sort (String path)",
            "value": 166,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Multi-criteria sort (Multi-keys)",
            "value": 230,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Deep nested path sort (Deep path)",
            "value": 582,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 164,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Custom callback function sort (SortKeyFn)",
            "value": 717,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With explicit collator instance",
            "value": 112,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With custom sensitivity options (Cache key generation)",
            "value": 113,
            "unit": "hz"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "committer": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "id": "fa364fe68490cc3768d3ac0d2fd5895ac34f3a90",
          "message": "chore(deps-dev): bump typescript-eslint from 8.67.0 to 8.68.0",
          "timestamp": "2026-08-22T19:09:53Z",
          "url": "https://github.com/GabrielleMi/dev-vault/pull/68/commits/fa364fe68490cc3768d3ac0d2fd5895ac34f3a90"
        },
        "date": 1787963677674,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "test/object.bench.ts > getEntry() > Simple access (1 level)",
            "value": 7019877,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep nested path (4 levels)",
            "value": 5268788,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Array access",
            "value": 5733693,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep complex mixed path",
            "value": 5086715,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Early failure (Non-existent path in the middle)",
            "value": 5645571,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Edge case (Empty string key)",
            "value": 9644654,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Simple key",
            "value": 65550,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Deep path (3 levels)",
            "value": 39769,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Fuzzy Match - Threshold 0.8",
            "value": 27116,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Multi-term Search - Exact match",
            "value": 65353,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Case Sensitive scan",
            "value": 89130,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Normalized scan",
            "value": 59201,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Simple key",
            "value": 576,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Deep path (3 levels)",
            "value": 407,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Fuzzy Match - Threshold 0.8",
            "value": 250,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Multi-term Search - Exact match",
            "value": 623,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Case Sensitive scan",
            "value": 874,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Normalized scan",
            "value": 561,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Simple property sort (String path)",
            "value": 25842,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Multi-criteria sort (Multi-keys)",
            "value": 36941,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Deep nested path sort (Deep path)",
            "value": 97275,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 26336,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Custom callback function sort (SortKeyFn)",
            "value": 113049,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With explicit collator instance",
            "value": 17527,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With custom sensitivity options (Cache key generation)",
            "value": 17053,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Simple property sort (String path)",
            "value": 167,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Multi-criteria sort (Multi-keys)",
            "value": 243,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Deep nested path sort (Deep path)",
            "value": 596,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 168,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Custom callback function sort (SortKeyFn)",
            "value": 705,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With explicit collator instance",
            "value": 114,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With custom sensitivity options (Cache key generation)",
            "value": 113,
            "unit": "hz"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "committer": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "id": "0823a35c79f100f2ee8596792257882d2c03a60f",
          "message": "chore(deps-dev): bump @types/node from 26.2.0 to 26.3.0",
          "timestamp": "2026-08-22T19:09:53Z",
          "url": "https://github.com/GabrielleMi/dev-vault/pull/69/commits/0823a35c79f100f2ee8596792257882d2c03a60f"
        },
        "date": 1787963692914,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "test/object.bench.ts > getEntry() > Simple access (1 level)",
            "value": 6822287,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep nested path (4 levels)",
            "value": 4885223,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Array access",
            "value": 5276923,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep complex mixed path",
            "value": 4738314,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Early failure (Non-existent path in the middle)",
            "value": 5261373,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Edge case (Empty string key)",
            "value": 9884753,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Simple key",
            "value": 57592,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Deep path (3 levels)",
            "value": 34110,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Fuzzy Match - Threshold 0.8",
            "value": 23989,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Multi-term Search - Exact match",
            "value": 53793,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Case Sensitive scan",
            "value": 86084,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Normalized scan",
            "value": 53454,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Simple key",
            "value": 505,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Deep path (3 levels)",
            "value": 337,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Fuzzy Match - Threshold 0.8",
            "value": 219,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Multi-term Search - Exact match",
            "value": 520,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Case Sensitive scan",
            "value": 816,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Normalized scan",
            "value": 472,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Simple property sort (String path)",
            "value": 24362,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Multi-criteria sort (Multi-keys)",
            "value": 36174,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Deep nested path sort (Deep path)",
            "value": 95739,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 24820,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Custom callback function sort (SortKeyFn)",
            "value": 113700,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With explicit collator instance",
            "value": 16184,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With custom sensitivity options (Cache key generation)",
            "value": 15780,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Simple property sort (String path)",
            "value": 164,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Multi-criteria sort (Multi-keys)",
            "value": 241,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Deep nested path sort (Deep path)",
            "value": 573,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 165,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Custom callback function sort (SortKeyFn)",
            "value": 724,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With explicit collator instance",
            "value": 107,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With custom sensitivity options (Cache key generation)",
            "value": 107,
            "unit": "hz"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "committer": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "id": "87099527aaf95498caf9e4ba4c2f260c929ff255",
          "message": "chore(deps-dev): bump typescript-eslint from 8.67.0 to 8.69.0",
          "timestamp": "2026-08-22T19:09:53Z",
          "url": "https://github.com/GabrielleMi/dev-vault/pull/70/commits/87099527aaf95498caf9e4ba4c2f260c929ff255"
        },
        "date": 1788568458804,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "test/object.bench.ts > getEntry() > Simple access (1 level)",
            "value": 6937642,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep nested path (4 levels)",
            "value": 4967481,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Array access",
            "value": 5417270,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep complex mixed path",
            "value": 5011697,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Early failure (Non-existent path in the middle)",
            "value": 5217456,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Edge case (Empty string key)",
            "value": 10726912,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Simple key",
            "value": 56329,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Deep path (3 levels)",
            "value": 31820,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Fuzzy Match - Threshold 0.8",
            "value": 24463,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Multi-term Search - Exact match",
            "value": 52402,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Case Sensitive scan",
            "value": 80579,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Normalized scan",
            "value": 55070,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Simple key",
            "value": 463,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Deep path (3 levels)",
            "value": 319,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Fuzzy Match - Threshold 0.8",
            "value": 227,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Multi-term Search - Exact match",
            "value": 500,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Case Sensitive scan",
            "value": 712,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Normalized scan",
            "value": 526,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Simple property sort (String path)",
            "value": 22792,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Multi-criteria sort (Multi-keys)",
            "value": 35829,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Deep nested path sort (Deep path)",
            "value": 96470,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 23228,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Custom callback function sort (SortKeyFn)",
            "value": 114098,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With explicit collator instance",
            "value": 16040,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With custom sensitivity options (Cache key generation)",
            "value": 15754,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Simple property sort (String path)",
            "value": 156,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Multi-criteria sort (Multi-keys)",
            "value": 234,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Deep nested path sort (Deep path)",
            "value": 550,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 166,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Custom callback function sort (SortKeyFn)",
            "value": 731,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With explicit collator instance",
            "value": 107,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With custom sensitivity options (Cache key generation)",
            "value": 105,
            "unit": "hz"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "committer": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "id": "24bb72e56f219a16101c96c117109934cb33781f",
          "message": "chore(deps-dev): bump @eslint/json from 2.0.1 to 2.1.0",
          "timestamp": "2026-08-22T19:09:53Z",
          "url": "https://github.com/GabrielleMi/dev-vault/pull/71/commits/24bb72e56f219a16101c96c117109934cb33781f"
        },
        "date": 1788568473552,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "test/object.bench.ts > getEntry() > Simple access (1 level)",
            "value": 9180270,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep nested path (4 levels)",
            "value": 6687438,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Array access",
            "value": 7020719,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep complex mixed path",
            "value": 6299767,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Early failure (Non-existent path in the middle)",
            "value": 7020308,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Edge case (Empty string key)",
            "value": 13269498,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Simple key",
            "value": 80019,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Deep path (3 levels)",
            "value": 45898,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Fuzzy Match - Threshold 0.8",
            "value": 32058,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Multi-term Search - Exact match",
            "value": 77142,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Case Sensitive scan",
            "value": 120805,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Normalized scan",
            "value": 77717,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Simple key",
            "value": 724,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Deep path (3 levels)",
            "value": 463,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Fuzzy Match - Threshold 0.8",
            "value": 307,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Multi-term Search - Exact match",
            "value": 783,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Case Sensitive scan",
            "value": 1209,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Normalized scan",
            "value": 735,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Simple property sort (String path)",
            "value": 29747,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Multi-criteria sort (Multi-keys)",
            "value": 42349,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Deep nested path sort (Deep path)",
            "value": 120536,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 28144,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Custom callback function sort (SortKeyFn)",
            "value": 153710,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With explicit collator instance",
            "value": 18838,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With custom sensitivity options (Cache key generation)",
            "value": 18175,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Simple property sort (String path)",
            "value": 181,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Multi-criteria sort (Multi-keys)",
            "value": 275,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Deep nested path sort (Deep path)",
            "value": 719,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 189,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Custom callback function sort (SortKeyFn)",
            "value": 1037,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With explicit collator instance",
            "value": 129,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With custom sensitivity options (Cache key generation)",
            "value": 127,
            "unit": "hz"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "committer": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "id": "0185b2c532df783a43bbcae135e4ebf781274d98",
          "message": "chore(deps-dev): bump @types/node from 26.2.0 to 26.4.1",
          "timestamp": "2026-08-22T19:09:53Z",
          "url": "https://github.com/GabrielleMi/dev-vault/pull/72/commits/0185b2c532df783a43bbcae135e4ebf781274d98"
        },
        "date": 1788568492851,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "test/object.bench.ts > getEntry() > Simple access (1 level)",
            "value": 7001992,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep nested path (4 levels)",
            "value": 5175703,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Array access",
            "value": 5519251,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep complex mixed path",
            "value": 4933293,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Early failure (Non-existent path in the middle)",
            "value": 5266125,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Edge case (Empty string key)",
            "value": 10480928,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Simple key",
            "value": 56071,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Deep path (3 levels)",
            "value": 31649,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Fuzzy Match - Threshold 0.8",
            "value": 23442,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Multi-term Search - Exact match",
            "value": 58615,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Case Sensitive scan",
            "value": 88183,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Normalized scan",
            "value": 55502,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Simple key",
            "value": 460,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Deep path (3 levels)",
            "value": 321,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Fuzzy Match - Threshold 0.8",
            "value": 218,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Multi-term Search - Exact match",
            "value": 531,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Case Sensitive scan",
            "value": 824,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Normalized scan",
            "value": 520,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Simple property sort (String path)",
            "value": 24282,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Multi-criteria sort (Multi-keys)",
            "value": 35499,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Deep nested path sort (Deep path)",
            "value": 95668,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 24192,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Custom callback function sort (SortKeyFn)",
            "value": 110044,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With explicit collator instance",
            "value": 15065,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With custom sensitivity options (Cache key generation)",
            "value": 15634,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Simple property sort (String path)",
            "value": 164,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Multi-criteria sort (Multi-keys)",
            "value": 234,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Deep nested path sort (Deep path)",
            "value": 572,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 163,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Custom callback function sort (SortKeyFn)",
            "value": 747,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With explicit collator instance",
            "value": 101,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With custom sensitivity options (Cache key generation)",
            "value": 106,
            "unit": "hz"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "committer": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "id": "86295d6463de9c006f36059202774672c40bfa4b",
          "message": "chore(deps-dev): bump globals from 17.11.0 to 17.12.0",
          "timestamp": "2026-08-22T19:09:53Z",
          "url": "https://github.com/GabrielleMi/dev-vault/pull/73/commits/86295d6463de9c006f36059202774672c40bfa4b"
        },
        "date": 1788568499646,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "test/object.bench.ts > getEntry() > Simple access (1 level)",
            "value": 6765770,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep nested path (4 levels)",
            "value": 4874228,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Array access",
            "value": 5254499,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep complex mixed path",
            "value": 4658076,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Early failure (Non-existent path in the middle)",
            "value": 5250969,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Edge case (Empty string key)",
            "value": 10128847,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Simple key",
            "value": 56430,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Deep path (3 levels)",
            "value": 31877,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Fuzzy Match - Threshold 0.8",
            "value": 23694,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Multi-term Search - Exact match",
            "value": 62416,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Case Sensitive scan",
            "value": 88224,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Normalized scan",
            "value": 50192,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Simple key",
            "value": 464,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Deep path (3 levels)",
            "value": 320,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Fuzzy Match - Threshold 0.8",
            "value": 228,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Multi-term Search - Exact match",
            "value": 568,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Case Sensitive scan",
            "value": 836,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Normalized scan",
            "value": 471,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Simple property sort (String path)",
            "value": 24720,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Multi-criteria sort (Multi-keys)",
            "value": 36474,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Deep nested path sort (Deep path)",
            "value": 97735,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 25261,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Custom callback function sort (SortKeyFn)",
            "value": 114892,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With explicit collator instance",
            "value": 15894,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With custom sensitivity options (Cache key generation)",
            "value": 15540,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Simple property sort (String path)",
            "value": 157,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Multi-criteria sort (Multi-keys)",
            "value": 244,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Deep nested path sort (Deep path)",
            "value": 585,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 161,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Custom callback function sort (SortKeyFn)",
            "value": 741,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With explicit collator instance",
            "value": 106,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With custom sensitivity options (Cache key generation)",
            "value": 106,
            "unit": "hz"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "committer": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "id": "88672441b4eae6b35dae6e89a297979cb7d3f009",
          "message": "chore(deps-dev): bump @types/node from 26.2.0 to 26.5.0",
          "timestamp": "2026-08-22T19:09:53Z",
          "url": "https://github.com/GabrielleMi/dev-vault/pull/74/commits/88672441b4eae6b35dae6e89a297979cb7d3f009"
        },
        "date": 1789173264761,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "test/object.bench.ts > getEntry() > Simple access (1 level)",
            "value": 6713268,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep nested path (4 levels)",
            "value": 5044641,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Array access",
            "value": 5286446,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep complex mixed path",
            "value": 4799410,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Early failure (Non-existent path in the middle)",
            "value": 5246069,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Edge case (Empty string key)",
            "value": 9984852,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Simple key",
            "value": 58275,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Deep path (3 levels)",
            "value": 34617,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Fuzzy Match - Threshold 0.8",
            "value": 24638,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Multi-term Search - Exact match",
            "value": 57528,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Case Sensitive scan",
            "value": 88024,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Normalized scan",
            "value": 55246,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Simple key",
            "value": 502,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Deep path (3 levels)",
            "value": 347,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Fuzzy Match - Threshold 0.8",
            "value": 233,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Multi-term Search - Exact match",
            "value": 538,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Case Sensitive scan",
            "value": 810,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Normalized scan",
            "value": 524,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Simple property sort (String path)",
            "value": 24068,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Multi-criteria sort (Multi-keys)",
            "value": 35953,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Deep nested path sort (Deep path)",
            "value": 92964,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 25160,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Custom callback function sort (SortKeyFn)",
            "value": 113676,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With explicit collator instance",
            "value": 15851,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With custom sensitivity options (Cache key generation)",
            "value": 15741,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Simple property sort (String path)",
            "value": 164,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Multi-criteria sort (Multi-keys)",
            "value": 234,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Deep nested path sort (Deep path)",
            "value": 577,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 166,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Custom callback function sort (SortKeyFn)",
            "value": 753,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With explicit collator instance",
            "value": 106,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With custom sensitivity options (Cache key generation)",
            "value": 107,
            "unit": "hz"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "committer": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "id": "2d50d075a73c8dd6497453df39e18dcc410da8a5",
          "message": "chore(deps-dev): bump typescript-eslint from 8.67.0 to 8.70.0",
          "timestamp": "2026-08-22T19:09:53Z",
          "url": "https://github.com/GabrielleMi/dev-vault/pull/75/commits/2d50d075a73c8dd6497453df39e18dcc410da8a5"
        },
        "date": 1789173284241,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "test/object.bench.ts > getEntry() > Simple access (1 level)",
            "value": 6880224,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep nested path (4 levels)",
            "value": 4999003,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Array access",
            "value": 5331159,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep complex mixed path",
            "value": 4797845,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Early failure (Non-existent path in the middle)",
            "value": 5652012,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Edge case (Empty string key)",
            "value": 10351614,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Simple key",
            "value": 57122,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Deep path (3 levels)",
            "value": 34750,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Fuzzy Match - Threshold 0.8",
            "value": 23335,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Multi-term Search - Exact match",
            "value": 58098,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Case Sensitive scan",
            "value": 84109,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Normalized scan",
            "value": 57168,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Simple key",
            "value": 488,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Deep path (3 levels)",
            "value": 350,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Fuzzy Match - Threshold 0.8",
            "value": 215,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Multi-term Search - Exact match",
            "value": 558,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Case Sensitive scan",
            "value": 777,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Normalized scan",
            "value": 528,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Simple property sort (String path)",
            "value": 24299,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Multi-criteria sort (Multi-keys)",
            "value": 35340,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Deep nested path sort (Deep path)",
            "value": 96417,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 24977,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Custom callback function sort (SortKeyFn)",
            "value": 114334,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With explicit collator instance",
            "value": 16069,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With custom sensitivity options (Cache key generation)",
            "value": 15694,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Simple property sort (String path)",
            "value": 161,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Multi-criteria sort (Multi-keys)",
            "value": 234,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Deep nested path sort (Deep path)",
            "value": 568,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 162,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Custom callback function sort (SortKeyFn)",
            "value": 733,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With explicit collator instance",
            "value": 106,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With custom sensitivity options (Cache key generation)",
            "value": 106,
            "unit": "hz"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "committer": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "id": "1fa8b38d3b7e5fe77fe6feded4ee5283a4c69e4b",
          "message": "chore(deps-dev): bump eslint from 10.9.0 to 10.10.0",
          "timestamp": "2026-08-22T19:09:53Z",
          "url": "https://github.com/GabrielleMi/dev-vault/pull/76/commits/1fa8b38d3b7e5fe77fe6feded4ee5283a4c69e4b"
        },
        "date": 1789173293481,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "test/object.bench.ts > getEntry() > Simple access (1 level)",
            "value": 12318636,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep nested path (4 levels)",
            "value": 9110810,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Array access",
            "value": 9520362,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep complex mixed path",
            "value": 8730027,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Early failure (Non-existent path in the middle)",
            "value": 9518953,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Edge case (Empty string key)",
            "value": 16841774,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Simple key",
            "value": 105998,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Deep path (3 levels)",
            "value": 64727,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Fuzzy Match - Threshold 0.8",
            "value": 40271,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Multi-term Search - Exact match",
            "value": 103171,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Case Sensitive scan",
            "value": 153075,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Normalized scan",
            "value": 93690,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Simple key",
            "value": 918,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Deep path (3 levels)",
            "value": 642,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Fuzzy Match - Threshold 0.8",
            "value": 363,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Multi-term Search - Exact match",
            "value": 1012,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Case Sensitive scan",
            "value": 1552,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Normalized scan",
            "value": 890,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Simple property sort (String path)",
            "value": 34097,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Multi-criteria sort (Multi-keys)",
            "value": 55826,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Deep nested path sort (Deep path)",
            "value": 148829,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 37689,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Custom callback function sort (SortKeyFn)",
            "value": 192581,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With explicit collator instance",
            "value": 24478,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With custom sensitivity options (Cache key generation)",
            "value": 23978,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Simple property sort (String path)",
            "value": 236,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Multi-criteria sort (Multi-keys)",
            "value": 359,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Deep nested path sort (Deep path)",
            "value": 858,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 237,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Custom callback function sort (SortKeyFn)",
            "value": 1288,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With explicit collator instance",
            "value": 166,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With custom sensitivity options (Cache key generation)",
            "value": 166,
            "unit": "hz"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "committer": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "id": "09e7baedc8624793e8a9e11dcfe7347abcc21433",
          "message": "chore(deps-dev): bump @types/node from 26.2.0 to 26.6.1",
          "timestamp": "2026-08-22T19:09:53Z",
          "url": "https://github.com/GabrielleMi/dev-vault/pull/77/commits/09e7baedc8624793e8a9e11dcfe7347abcc21433"
        },
        "date": 1789778099557,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "test/object.bench.ts > getEntry() > Simple access (1 level)",
            "value": 10002748,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep nested path (4 levels)",
            "value": 7165684,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Array access",
            "value": 7582443,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep complex mixed path",
            "value": 7184592,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Early failure (Non-existent path in the middle)",
            "value": 8120074,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Edge case (Empty string key)",
            "value": 15387988,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Simple key",
            "value": 88712,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Deep path (3 levels)",
            "value": 48478,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Fuzzy Match - Threshold 0.8",
            "value": 34292,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Multi-term Search - Exact match",
            "value": 79152,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Case Sensitive scan",
            "value": 134884,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Normalized scan",
            "value": 78887,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Simple key",
            "value": 772,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Deep path (3 levels)",
            "value": 493,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Fuzzy Match - Threshold 0.8",
            "value": 323,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Multi-term Search - Exact match",
            "value": 787,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Case Sensitive scan",
            "value": 1358,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Normalized scan",
            "value": 770,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Simple property sort (String path)",
            "value": 31888,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Multi-criteria sort (Multi-keys)",
            "value": 45646,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Deep nested path sort (Deep path)",
            "value": 124743,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 31252,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Custom callback function sort (SortKeyFn)",
            "value": 161331,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With explicit collator instance",
            "value": 19984,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With custom sensitivity options (Cache key generation)",
            "value": 19732,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Simple property sort (String path)",
            "value": 196,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Multi-criteria sort (Multi-keys)",
            "value": 305,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Deep nested path sort (Deep path)",
            "value": 748,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 199,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Custom callback function sort (SortKeyFn)",
            "value": 1107,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With explicit collator instance",
            "value": 138,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With custom sensitivity options (Cache key generation)",
            "value": 137,
            "unit": "hz"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "committer": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "id": "551301ea6fee09ac51b9c09b61e8bec073348ad3",
          "message": "chore(deps-dev): bump @types/node from 26.2.0 to 26.6.2",
          "timestamp": "2026-08-22T19:09:53Z",
          "url": "https://github.com/GabrielleMi/dev-vault/pull/78/commits/551301ea6fee09ac51b9c09b61e8bec073348ad3"
        },
        "date": 1790382854656,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "test/object.bench.ts > getEntry() > Simple access (1 level)",
            "value": 7066497,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep nested path (4 levels)",
            "value": 5259608,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Array access",
            "value": 5559085,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep complex mixed path",
            "value": 4942876,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Early failure (Non-existent path in the middle)",
            "value": 5326740,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Edge case (Empty string key)",
            "value": 10595252,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Simple key",
            "value": 57751,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Deep path (3 levels)",
            "value": 35523,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Fuzzy Match - Threshold 0.8",
            "value": 22569,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Multi-term Search - Exact match",
            "value": 57752,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Case Sensitive scan",
            "value": 85264,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Normalized scan",
            "value": 49256,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Simple key",
            "value": 508,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Deep path (3 levels)",
            "value": 354,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Fuzzy Match - Threshold 0.8",
            "value": 212,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Multi-term Search - Exact match",
            "value": 547,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Case Sensitive scan",
            "value": 816,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Normalized scan",
            "value": 456,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Simple property sort (String path)",
            "value": 24631,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Multi-criteria sort (Multi-keys)",
            "value": 36491,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Deep nested path sort (Deep path)",
            "value": 97252,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 25106,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Custom callback function sort (SortKeyFn)",
            "value": 114227,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With explicit collator instance",
            "value": 16113,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With custom sensitivity options (Cache key generation)",
            "value": 15746,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Simple property sort (String path)",
            "value": 158,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Multi-criteria sort (Multi-keys)",
            "value": 240,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Deep nested path sort (Deep path)",
            "value": 573,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 164,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Custom callback function sort (SortKeyFn)",
            "value": 728,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With explicit collator instance",
            "value": 107,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With custom sensitivity options (Cache key generation)",
            "value": 107,
            "unit": "hz"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "committer": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "id": "ce0ad65be729f30feaf4533d43d786e775ba5cae",
          "message": "chore(deps-dev): bump typescript-eslint from 8.67.0 to 8.70.1",
          "timestamp": "2026-08-22T19:09:53Z",
          "url": "https://github.com/GabrielleMi/dev-vault/pull/79/commits/ce0ad65be729f30feaf4533d43d786e775ba5cae"
        },
        "date": 1790382871487,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "test/object.bench.ts > getEntry() > Simple access (1 level)",
            "value": 7108923,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep nested path (4 levels)",
            "value": 5343598,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Array access",
            "value": 5614486,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep complex mixed path",
            "value": 4945535,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Early failure (Non-existent path in the middle)",
            "value": 5799634,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Edge case (Empty string key)",
            "value": 11035392,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Simple key",
            "value": 70327,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Deep path (3 levels)",
            "value": 37483,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Fuzzy Match - Threshold 0.8",
            "value": 25487,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Multi-term Search - Exact match",
            "value": 58117,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Case Sensitive scan",
            "value": 87755,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Normalized scan",
            "value": 56751,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Simple key",
            "value": 571,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Deep path (3 levels)",
            "value": 380,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Fuzzy Match - Threshold 0.8",
            "value": 239,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Multi-term Search - Exact match",
            "value": 557,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Case Sensitive scan",
            "value": 864,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Normalized scan",
            "value": 538,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Simple property sort (String path)",
            "value": 25663,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Multi-criteria sort (Multi-keys)",
            "value": 37379,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Deep nested path sort (Deep path)",
            "value": 107158,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 25383,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Custom callback function sort (SortKeyFn)",
            "value": 125508,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With explicit collator instance",
            "value": 15616,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With custom sensitivity options (Cache key generation)",
            "value": 15390,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Simple property sort (String path)",
            "value": 157,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Multi-criteria sort (Multi-keys)",
            "value": 246,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Deep nested path sort (Deep path)",
            "value": 629,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 162,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Custom callback function sort (SortKeyFn)",
            "value": 809,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With explicit collator instance",
            "value": 104,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With custom sensitivity options (Cache key generation)",
            "value": 104,
            "unit": "hz"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "committer": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "id": "e7b2b8b6a1bda76074d15ab8a5946253fb710876",
          "message": "chore(deps-dev): bump eslint from 10.9.0 to 10.11.0",
          "timestamp": "2026-08-22T19:09:53Z",
          "url": "https://github.com/GabrielleMi/dev-vault/pull/80/commits/e7b2b8b6a1bda76074d15ab8a5946253fb710876"
        },
        "date": 1790382884886,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "test/object.bench.ts > getEntry() > Simple access (1 level)",
            "value": 7043335,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep nested path (4 levels)",
            "value": 5064217,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Array access",
            "value": 5477168,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep complex mixed path",
            "value": 4936982,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Early failure (Non-existent path in the middle)",
            "value": 5807130,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Edge case (Empty string key)",
            "value": 10595928,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Simple key",
            "value": 57271,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Deep path (3 levels)",
            "value": 34668,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Fuzzy Match - Threshold 0.8",
            "value": 23171,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Multi-term Search - Exact match",
            "value": 66791,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Case Sensitive scan",
            "value": 90932,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Normalized scan",
            "value": 57153,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Simple key",
            "value": 511,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Deep path (3 levels)",
            "value": 341,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Fuzzy Match - Threshold 0.8",
            "value": 229,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Multi-term Search - Exact match",
            "value": 634,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Case Sensitive scan",
            "value": 870,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Normalized scan",
            "value": 531,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Simple property sort (String path)",
            "value": 24138,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Multi-criteria sort (Multi-keys)",
            "value": 36183,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Deep nested path sort (Deep path)",
            "value": 96255,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 24885,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Custom callback function sort (SortKeyFn)",
            "value": 113965,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With explicit collator instance",
            "value": 16050,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With custom sensitivity options (Cache key generation)",
            "value": 15705,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Simple property sort (String path)",
            "value": 164,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Multi-criteria sort (Multi-keys)",
            "value": 241,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Deep nested path sort (Deep path)",
            "value": 579,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 164,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Custom callback function sort (SortKeyFn)",
            "value": 734,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With explicit collator instance",
            "value": 107,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With custom sensitivity options (Cache key generation)",
            "value": 107,
            "unit": "hz"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "committer": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "id": "3bc2e0dbcbe005ecf64dad6ef2489c85833ce644",
          "message": "chore(deps-dev): bump typescript-eslint from 8.67.0 to 8.71.0",
          "timestamp": "2026-08-22T19:09:53Z",
          "url": "https://github.com/GabrielleMi/dev-vault/pull/81/commits/3bc2e0dbcbe005ecf64dad6ef2489c85833ce644"
        },
        "date": 1790987660126,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "test/object.bench.ts > getEntry() > Simple access (1 level)",
            "value": 13717405,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep nested path (4 levels)",
            "value": 10660235,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Array access",
            "value": 11427972,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep complex mixed path",
            "value": 9795851,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Early failure (Non-existent path in the middle)",
            "value": 11472896,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Edge case (Empty string key)",
            "value": 18938515,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Simple key",
            "value": 120491,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Deep path (3 levels)",
            "value": 74389,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Fuzzy Match - Threshold 0.8",
            "value": 54418,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Multi-term Search - Exact match",
            "value": 123456,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Case Sensitive scan",
            "value": 178923,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Normalized scan",
            "value": 123228,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Simple key",
            "value": 1066,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Deep path (3 levels)",
            "value": 757,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Fuzzy Match - Threshold 0.8",
            "value": 454,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Multi-term Search - Exact match",
            "value": 1106,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Case Sensitive scan",
            "value": 1756,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Normalized scan",
            "value": 1078,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Simple property sort (String path)",
            "value": 47803,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Multi-criteria sort (Multi-keys)",
            "value": 63072,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Deep nested path sort (Deep path)",
            "value": 178592,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 44357,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Custom callback function sort (SortKeyFn)",
            "value": 192059,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With explicit collator instance",
            "value": 29777,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With custom sensitivity options (Cache key generation)",
            "value": 29418,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Simple property sort (String path)",
            "value": 302,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Multi-criteria sort (Multi-keys)",
            "value": 457,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Deep nested path sort (Deep path)",
            "value": 1095,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 310,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Custom callback function sort (SortKeyFn)",
            "value": 1372,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With explicit collator instance",
            "value": 207,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With custom sensitivity options (Cache key generation)",
            "value": 204,
            "unit": "hz"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "committer": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "id": "0b4e88793b951fddf1c55ab1fe30f3c07654feb2",
          "message": "chore(deps-dev): bump @types/node from 26.2.0 to 26.6.3",
          "timestamp": "2026-08-22T19:09:53Z",
          "url": "https://github.com/GabrielleMi/dev-vault/pull/82/commits/0b4e88793b951fddf1c55ab1fe30f3c07654feb2"
        },
        "date": 1790987673872,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "test/object.bench.ts > getEntry() > Simple access (1 level)",
            "value": 6959653,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep nested path (4 levels)",
            "value": 5081227,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Array access",
            "value": 5609012,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep complex mixed path",
            "value": 4978913,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Early failure (Non-existent path in the middle)",
            "value": 5685959,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Edge case (Empty string key)",
            "value": 10685819,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Simple key",
            "value": 57557,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Deep path (3 levels)",
            "value": 33253,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Fuzzy Match - Threshold 0.8",
            "value": 23835,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Multi-term Search - Exact match",
            "value": 61938,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Case Sensitive scan",
            "value": 83847,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Normalized scan",
            "value": 55447,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Simple key",
            "value": 499,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Deep path (3 levels)",
            "value": 329,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Fuzzy Match - Threshold 0.8",
            "value": 219,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Multi-term Search - Exact match",
            "value": 570,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Case Sensitive scan",
            "value": 808,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Normalized scan",
            "value": 517,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Simple property sort (String path)",
            "value": 22437,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Multi-criteria sort (Multi-keys)",
            "value": 37284,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Deep nested path sort (Deep path)",
            "value": 97540,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 24847,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Custom callback function sort (SortKeyFn)",
            "value": 113939,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With explicit collator instance",
            "value": 15639,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With custom sensitivity options (Cache key generation)",
            "value": 15331,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Simple property sort (String path)",
            "value": 160,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Multi-criteria sort (Multi-keys)",
            "value": 239,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Deep nested path sort (Deep path)",
            "value": 578,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 159,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Custom callback function sort (SortKeyFn)",
            "value": 729,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With explicit collator instance",
            "value": 103,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With custom sensitivity options (Cache key generation)",
            "value": 103,
            "unit": "hz"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "committer": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "id": "ef27192f23628e9d70a4d3432c427ded6931d86c",
          "message": "chore(deps-dev): bump globals from 17.11.0 to 17.13.0",
          "timestamp": "2026-08-22T19:09:53Z",
          "url": "https://github.com/GabrielleMi/dev-vault/pull/83/commits/ef27192f23628e9d70a4d3432c427ded6931d86c"
        },
        "date": 1791593221969,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "test/object.bench.ts > getEntry() > Simple access (1 level)",
            "value": 13696913,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep nested path (4 levels)",
            "value": 10442756,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Array access",
            "value": 11269271,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep complex mixed path",
            "value": 10268573,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Early failure (Non-existent path in the middle)",
            "value": 12062635,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Edge case (Empty string key)",
            "value": 19777077,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Simple key",
            "value": 113428,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Deep path (3 levels)",
            "value": 74037,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Fuzzy Match - Threshold 0.8",
            "value": 56087,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Multi-term Search - Exact match",
            "value": 116371,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Case Sensitive scan",
            "value": 173600,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Normalized scan",
            "value": 123019,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Simple key",
            "value": 1058,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Deep path (3 levels)",
            "value": 717,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Fuzzy Match - Threshold 0.8",
            "value": 516,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Multi-term Search - Exact match",
            "value": 1148,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Case Sensitive scan",
            "value": 1704,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Normalized scan",
            "value": 1159,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Simple property sort (String path)",
            "value": 47794,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Multi-criteria sort (Multi-keys)",
            "value": 64616,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Deep nested path sort (Deep path)",
            "value": 177139,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 47260,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Custom callback function sort (SortKeyFn)",
            "value": 199064,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With explicit collator instance",
            "value": 26909,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With custom sensitivity options (Cache key generation)",
            "value": 26616,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Simple property sort (String path)",
            "value": 252,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Multi-criteria sort (Multi-keys)",
            "value": 453,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Deep nested path sort (Deep path)",
            "value": 1097,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 311,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Custom callback function sort (SortKeyFn)",
            "value": 1385,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With explicit collator instance",
            "value": 178,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With custom sensitivity options (Cache key generation)",
            "value": 176,
            "unit": "hz"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "committer": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "id": "3c7c59b86ecfadccc13f950342c34c760c7f9288",
          "message": "chore(deps-dev): bump @types/node from 26.2.0 to 26.6.4",
          "timestamp": "2026-08-22T19:09:53Z",
          "url": "https://github.com/GabrielleMi/dev-vault/pull/84/commits/3c7c59b86ecfadccc13f950342c34c760c7f9288"
        },
        "date": 1791593230758,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "test/object.bench.ts > getEntry() > Simple access (1 level)",
            "value": 13788644,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep nested path (4 levels)",
            "value": 10441612,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Array access",
            "value": 10804999,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep complex mixed path",
            "value": 9885484,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Early failure (Non-existent path in the middle)",
            "value": 11525915,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Edge case (Empty string key)",
            "value": 19614358,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Simple key",
            "value": 117601,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Deep path (3 levels)",
            "value": 71715,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Fuzzy Match - Threshold 0.8",
            "value": 52401,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Multi-term Search - Exact match",
            "value": 116489,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Case Sensitive scan",
            "value": 174589,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Normalized scan",
            "value": 117378,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Simple key",
            "value": 1037,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Deep path (3 levels)",
            "value": 733,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Fuzzy Match - Threshold 0.8",
            "value": 443,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Multi-term Search - Exact match",
            "value": 1125,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Case Sensitive scan",
            "value": 1700,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Normalized scan",
            "value": 1129,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Simple property sort (String path)",
            "value": 44587,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Multi-criteria sort (Multi-keys)",
            "value": 61115,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Deep nested path sort (Deep path)",
            "value": 167154,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 43895,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Custom callback function sort (SortKeyFn)",
            "value": 194839,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With explicit collator instance",
            "value": 28837,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With custom sensitivity options (Cache key generation)",
            "value": 27796,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Simple property sort (String path)",
            "value": 285,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Multi-criteria sort (Multi-keys)",
            "value": 396,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Deep nested path sort (Deep path)",
            "value": 1020,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 292,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Custom callback function sort (SortKeyFn)",
            "value": 1316,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With explicit collator instance",
            "value": 197,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With custom sensitivity options (Cache key generation)",
            "value": 195,
            "unit": "hz"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "committer": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "id": "8d263b3b67c9dc92b91ae5e744f6340dc5903ee4",
          "message": "chore(deps-dev): bump eslint from 10.9.0 to 10.12.0",
          "timestamp": "2026-08-22T19:09:53Z",
          "url": "https://github.com/GabrielleMi/dev-vault/pull/85/commits/8d263b3b67c9dc92b91ae5e744f6340dc5903ee4"
        },
        "date": 1791593247208,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "test/object.bench.ts > getEntry() > Simple access (1 level)",
            "value": 6904698,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep nested path (4 levels)",
            "value": 5141031,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Array access",
            "value": 5484149,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep complex mixed path",
            "value": 4892029,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Early failure (Non-existent path in the middle)",
            "value": 5304453,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Edge case (Empty string key)",
            "value": 10507294,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Simple key",
            "value": 42283,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Deep path (3 levels)",
            "value": 28748,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Fuzzy Match - Threshold 0.8",
            "value": 23226,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Multi-term Search - Exact match",
            "value": 51560,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Case Sensitive scan",
            "value": 65403,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Normalized scan",
            "value": 46702,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Simple key",
            "value": 364,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Deep path (3 levels)",
            "value": 278,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Fuzzy Match - Threshold 0.8",
            "value": 217,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Multi-term Search - Exact match",
            "value": 477,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Case Sensitive scan",
            "value": 627,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Normalized scan",
            "value": 434,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Simple property sort (String path)",
            "value": 22322,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Multi-criteria sort (Multi-keys)",
            "value": 35997,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Deep nested path sort (Deep path)",
            "value": 97303,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 24820,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Custom callback function sort (SortKeyFn)",
            "value": 114530,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With explicit collator instance",
            "value": 15690,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With custom sensitivity options (Cache key generation)",
            "value": 15373,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Simple property sort (String path)",
            "value": 164,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Multi-criteria sort (Multi-keys)",
            "value": 242,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Deep nested path sort (Deep path)",
            "value": 581,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 165,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Custom callback function sort (SortKeyFn)",
            "value": 746,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With explicit collator instance",
            "value": 103,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With custom sensitivity options (Cache key generation)",
            "value": 103,
            "unit": "hz"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "committer": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "id": "b930031d04697399306d97c8b7ef113aef8dffa5",
          "message": "chore(deps-dev): bump @eslint/json from 2.0.1 to 2.1.1",
          "timestamp": "2026-08-22T19:09:53Z",
          "url": "https://github.com/GabrielleMi/dev-vault/pull/86/commits/b930031d04697399306d97c8b7ef113aef8dffa5"
        },
        "date": 1791593257577,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "test/object.bench.ts > getEntry() > Simple access (1 level)",
            "value": 13450401,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep nested path (4 levels)",
            "value": 10488896,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Array access",
            "value": 9025691,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep complex mixed path",
            "value": 9857373,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Early failure (Non-existent path in the middle)",
            "value": 11321154,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Edge case (Empty string key)",
            "value": 19839829,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Simple key",
            "value": 108243,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Deep path (3 levels)",
            "value": 69486,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Fuzzy Match - Threshold 0.8",
            "value": 52965,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Multi-term Search - Exact match",
            "value": 120307,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Case Sensitive scan",
            "value": 170798,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Normalized scan",
            "value": 116907,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Simple key",
            "value": 960,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Deep path (3 levels)",
            "value": 704,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Fuzzy Match - Threshold 0.8",
            "value": 499,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Multi-term Search - Exact match",
            "value": 1143,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Case Sensitive scan",
            "value": 1776,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Normalized scan",
            "value": 1109,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Simple property sort (String path)",
            "value": 45671,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Multi-criteria sort (Multi-keys)",
            "value": 56398,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Deep nested path sort (Deep path)",
            "value": 168546,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 42567,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Custom callback function sort (SortKeyFn)",
            "value": 193036,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With explicit collator instance",
            "value": 29948,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With custom sensitivity options (Cache key generation)",
            "value": 29383,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Simple property sort (String path)",
            "value": 309,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Multi-criteria sort (Multi-keys)",
            "value": 458,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Deep nested path sort (Deep path)",
            "value": 1052,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 296,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Custom callback function sort (SortKeyFn)",
            "value": 1345,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With explicit collator instance",
            "value": 200,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With custom sensitivity options (Cache key generation)",
            "value": 200,
            "unit": "hz"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "committer": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "id": "1d4ae3f26521adc51a8fddfd3c56eb09e4c4f535",
          "message": "chore(deps-dev): bump typescript-eslint from 8.67.0 to 8.71.1",
          "timestamp": "2026-08-22T19:09:53Z",
          "url": "https://github.com/GabrielleMi/dev-vault/pull/87/commits/1d4ae3f26521adc51a8fddfd3c56eb09e4c4f535"
        },
        "date": 1791593271618,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "test/object.bench.ts > getEntry() > Simple access (1 level)",
            "value": 13140788,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep nested path (4 levels)",
            "value": 10128118,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Array access",
            "value": 10058744,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep complex mixed path",
            "value": 9711970,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Early failure (Non-existent path in the middle)",
            "value": 11177646,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Edge case (Empty string key)",
            "value": 18781707,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Simple key",
            "value": 112119,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Deep path (3 levels)",
            "value": 69826,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Fuzzy Match - Threshold 0.8",
            "value": 53462,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Multi-term Search - Exact match",
            "value": 113875,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Case Sensitive scan",
            "value": 179286,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Normalized scan",
            "value": 114905,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Simple key",
            "value": 1026,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Deep path (3 levels)",
            "value": 717,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Fuzzy Match - Threshold 0.8",
            "value": 501,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Multi-term Search - Exact match",
            "value": 1086,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Case Sensitive scan",
            "value": 1814,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Normalized scan",
            "value": 1092,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Simple property sort (String path)",
            "value": 44345,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Multi-criteria sort (Multi-keys)",
            "value": 58315,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Deep nested path sort (Deep path)",
            "value": 160164,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 43632,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Custom callback function sort (SortKeyFn)",
            "value": 190019,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With explicit collator instance",
            "value": 27992,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With custom sensitivity options (Cache key generation)",
            "value": 27220,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Simple property sort (String path)",
            "value": 292,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Multi-criteria sort (Multi-keys)",
            "value": 426,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Deep nested path sort (Deep path)",
            "value": 1017,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 289,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Custom callback function sort (SortKeyFn)",
            "value": 1202,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With explicit collator instance",
            "value": 195,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With custom sensitivity options (Cache key generation)",
            "value": 193,
            "unit": "hz"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "committer": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "id": "80ef3bd8b8c74e2f49e5b272319258c00368e120",
          "message": "chore(deps): bump shell-quote from 1.9.0 to 1.12.0",
          "timestamp": "2026-08-22T19:09:53Z",
          "url": "https://github.com/GabrielleMi/dev-vault/pull/88/commits/80ef3bd8b8c74e2f49e5b272319258c00368e120"
        },
        "date": 1791904226354,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "test/object.bench.ts > getEntry() > Simple access (1 level)",
            "value": 9397608,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep nested path (4 levels)",
            "value": 7454110,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Array access",
            "value": 7856691,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep complex mixed path",
            "value": 7070262,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Early failure (Non-existent path in the middle)",
            "value": 8030422,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Edge case (Empty string key)",
            "value": 14047204,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Simple key",
            "value": 81701,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Deep path (3 levels)",
            "value": 51690,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Fuzzy Match - Threshold 0.8",
            "value": 35094,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Multi-term Search - Exact match",
            "value": 83091,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Case Sensitive scan",
            "value": 113291,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Normalized scan",
            "value": 79159,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Simple key",
            "value": 706,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Deep path (3 levels)",
            "value": 506,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Fuzzy Match - Threshold 0.8",
            "value": 338,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Multi-term Search - Exact match",
            "value": 788,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Case Sensitive scan",
            "value": 1117,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Normalized scan",
            "value": 751,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Simple property sort (String path)",
            "value": 33581,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Multi-criteria sort (Multi-keys)",
            "value": 47794,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Deep nested path sort (Deep path)",
            "value": 123805,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 31428,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Custom callback function sort (SortKeyFn)",
            "value": 135456,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With explicit collator instance",
            "value": 22517,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With custom sensitivity options (Cache key generation)",
            "value": 21957,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Simple property sort (String path)",
            "value": 205,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Multi-criteria sort (Multi-keys)",
            "value": 310,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Deep nested path sort (Deep path)",
            "value": 760,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 204,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Custom callback function sort (SortKeyFn)",
            "value": 912,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With explicit collator instance",
            "value": 144,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With custom sensitivity options (Cache key generation)",
            "value": 147,
            "unit": "hz"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "committer": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "id": "b68bd15a08416084ed0bfc975d0b64647bd4673e",
          "message": "chore(deps-dev): bump typescript-eslint from 8.67.0 to 8.71.2",
          "timestamp": "2026-08-22T19:09:53Z",
          "url": "https://github.com/GabrielleMi/dev-vault/pull/89/commits/b68bd15a08416084ed0bfc975d0b64647bd4673e"
        },
        "date": 1792197267412,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "test/object.bench.ts > getEntry() > Simple access (1 level)",
            "value": 9557907,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep nested path (4 levels)",
            "value": 7312258,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Array access",
            "value": 7512846,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep complex mixed path",
            "value": 6721331,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Early failure (Non-existent path in the middle)",
            "value": 7852197,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Edge case (Empty string key)",
            "value": 13382295,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Simple key",
            "value": 85296,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Deep path (3 levels)",
            "value": 50648,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Fuzzy Match - Threshold 0.8",
            "value": 37946,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Multi-term Search - Exact match",
            "value": 84071,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Case Sensitive scan",
            "value": 113839,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Normalized scan",
            "value": 79361,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Simple key",
            "value": 751,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Deep path (3 levels)",
            "value": 496,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Fuzzy Match - Threshold 0.8",
            "value": 336,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Multi-term Search - Exact match",
            "value": 778,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Case Sensitive scan",
            "value": 1122,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Normalized scan",
            "value": 749,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Simple property sort (String path)",
            "value": 34682,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Multi-criteria sort (Multi-keys)",
            "value": 47815,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Deep nested path sort (Deep path)",
            "value": 123284,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 30447,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Custom callback function sort (SortKeyFn)",
            "value": 145050,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With explicit collator instance",
            "value": 22085,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With custom sensitivity options (Cache key generation)",
            "value": 21948,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Simple property sort (String path)",
            "value": 214,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Multi-criteria sort (Multi-keys)",
            "value": 312,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Deep nested path sort (Deep path)",
            "value": 759,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 214,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Custom callback function sort (SortKeyFn)",
            "value": 927,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With explicit collator instance",
            "value": 145,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With custom sensitivity options (Cache key generation)",
            "value": 145,
            "unit": "hz"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "committer": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "id": "ad2d94e3fefd098bedf35ce8dc844fe2bbcf83dd",
          "message": "chore(deps-dev): bump concurrently from 10.0.5 to 10.0.6",
          "timestamp": "2026-08-22T19:09:53Z",
          "url": "https://github.com/GabrielleMi/dev-vault/pull/90/commits/ad2d94e3fefd098bedf35ce8dc844fe2bbcf83dd"
        },
        "date": 1792197281993,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "test/object.bench.ts > getEntry() > Simple access (1 level)",
            "value": 6919530,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep nested path (4 levels)",
            "value": 4950641,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Array access",
            "value": 5573693,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep complex mixed path",
            "value": 4939231,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Early failure (Non-existent path in the middle)",
            "value": 5474691,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Edge case (Empty string key)",
            "value": 11068907,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Simple key",
            "value": 55053,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Deep path (3 levels)",
            "value": 35359,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Fuzzy Match - Threshold 0.8",
            "value": 23833,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Multi-term Search - Exact match",
            "value": 58035,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Case Sensitive scan",
            "value": 85735,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Normalized scan",
            "value": 56976,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Simple key",
            "value": 496,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Deep path (3 levels)",
            "value": 352,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Fuzzy Match - Threshold 0.8",
            "value": 221,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Multi-term Search - Exact match",
            "value": 538,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Case Sensitive scan",
            "value": 795,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Normalized scan",
            "value": 524,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Simple property sort (String path)",
            "value": 22058,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Multi-criteria sort (Multi-keys)",
            "value": 35938,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Deep nested path sort (Deep path)",
            "value": 97042,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 24570,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Custom callback function sort (SortKeyFn)",
            "value": 113666,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With explicit collator instance",
            "value": 15721,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With custom sensitivity options (Cache key generation)",
            "value": 15417,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Simple property sort (String path)",
            "value": 164,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Multi-criteria sort (Multi-keys)",
            "value": 242,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Deep nested path sort (Deep path)",
            "value": 580,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 155,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Custom callback function sort (SortKeyFn)",
            "value": 735,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With explicit collator instance",
            "value": 104,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With custom sensitivity options (Cache key generation)",
            "value": 104,
            "unit": "hz"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "committer": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "id": "65585d22b3c1bc3212d3c251c4e4106b84f4d324",
          "message": "chore(deps-dev): bump @types/node from 26.2.0 to 26.6.5",
          "timestamp": "2026-08-22T19:09:53Z",
          "url": "https://github.com/GabrielleMi/dev-vault/pull/91/commits/65585d22b3c1bc3212d3c251c4e4106b84f4d324"
        },
        "date": 1792197298589,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "test/object.bench.ts > getEntry() > Simple access (1 level)",
            "value": 7016864,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep nested path (4 levels)",
            "value": 4848852,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Array access",
            "value": 5494617,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep complex mixed path",
            "value": 4887240,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Early failure (Non-existent path in the middle)",
            "value": 5304856,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Edge case (Empty string key)",
            "value": 11040835,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Simple key",
            "value": 57172,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Deep path (3 levels)",
            "value": 33327,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Fuzzy Match - Threshold 0.8",
            "value": 23529,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Multi-term Search - Exact match",
            "value": 57547,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Case Sensitive scan",
            "value": 82243,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Normalized scan",
            "value": 51149,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Simple key",
            "value": 472,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Deep path (3 levels)",
            "value": 334,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Fuzzy Match - Threshold 0.8",
            "value": 216,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Multi-term Search - Exact match",
            "value": 540,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Case Sensitive scan",
            "value": 808,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Normalized scan",
            "value": 480,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Simple property sort (String path)",
            "value": 21918,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Multi-criteria sort (Multi-keys)",
            "value": 36499,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Deep nested path sort (Deep path)",
            "value": 97041,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 23771,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Custom callback function sort (SortKeyFn)",
            "value": 115589,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With explicit collator instance",
            "value": 15796,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With custom sensitivity options (Cache key generation)",
            "value": 15467,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Simple property sort (String path)",
            "value": 165,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Multi-criteria sort (Multi-keys)",
            "value": 244,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Deep nested path sort (Deep path)",
            "value": 580,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 156,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Custom callback function sort (SortKeyFn)",
            "value": 735,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With explicit collator instance",
            "value": 104,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With custom sensitivity options (Cache key generation)",
            "value": 104,
            "unit": "hz"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "committer": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "id": "963d895fa54ba30d15e4a6c3823f65095779fa3d",
          "message": "chore(deps-dev): bump typescript-eslint from 8.67.0 to 8.72.0",
          "timestamp": "2026-08-22T19:09:53Z",
          "url": "https://github.com/GabrielleMi/dev-vault/pull/92/commits/963d895fa54ba30d15e4a6c3823f65095779fa3d"
        },
        "date": 1792802059439,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "test/object.bench.ts > getEntry() > Simple access (1 level)",
            "value": 6551729,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep nested path (4 levels)",
            "value": 5027676,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Array access",
            "value": 5495563,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep complex mixed path",
            "value": 4673032,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Early failure (Non-existent path in the middle)",
            "value": 5348448,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Edge case (Empty string key)",
            "value": 10239765,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Simple key",
            "value": 54355,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Deep path (3 levels)",
            "value": 34733,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Fuzzy Match - Threshold 0.8",
            "value": 23963,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Multi-term Search - Exact match",
            "value": 59589,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Case Sensitive scan",
            "value": 84165,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Normalized scan",
            "value": 51646,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Simple key",
            "value": 486,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Deep path (3 levels)",
            "value": 347,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Fuzzy Match - Threshold 0.8",
            "value": 223,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Multi-term Search - Exact match",
            "value": 537,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Case Sensitive scan",
            "value": 787,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Normalized scan",
            "value": 480,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Simple property sort (String path)",
            "value": 22220,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Multi-criteria sort (Multi-keys)",
            "value": 36348,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Deep nested path sort (Deep path)",
            "value": 95358,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 23641,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Custom callback function sort (SortKeyFn)",
            "value": 115313,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With explicit collator instance",
            "value": 15632,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With custom sensitivity options (Cache key generation)",
            "value": 15298,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Simple property sort (String path)",
            "value": 160,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Multi-criteria sort (Multi-keys)",
            "value": 228,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Deep nested path sort (Deep path)",
            "value": 558,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 154,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Custom callback function sort (SortKeyFn)",
            "value": 728,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With explicit collator instance",
            "value": 102,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With custom sensitivity options (Cache key generation)",
            "value": 102,
            "unit": "hz"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "committer": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "id": "a8384cf8f00fd66011c177e031b23b3b49cc858f",
          "message": "chore(deps-dev): bump eslint from 10.9.0 to 10.13.0",
          "timestamp": "2026-08-22T19:09:53Z",
          "url": "https://github.com/GabrielleMi/dev-vault/pull/93/commits/a8384cf8f00fd66011c177e031b23b3b49cc858f"
        },
        "date": 1792802079025,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "test/object.bench.ts > getEntry() > Simple access (1 level)",
            "value": 6899782,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep nested path (4 levels)",
            "value": 5274267,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Array access",
            "value": 5599640,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep complex mixed path",
            "value": 4955464,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Early failure (Non-existent path in the middle)",
            "value": 5595560,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Edge case (Empty string key)",
            "value": 10446552,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Simple key",
            "value": 55873,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Deep path (3 levels)",
            "value": 32965,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Fuzzy Match - Threshold 0.8",
            "value": 23007,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Multi-term Search - Exact match",
            "value": 57787,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Case Sensitive scan",
            "value": 81931,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Normalized scan",
            "value": 52132,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Simple key",
            "value": 466,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Deep path (3 levels)",
            "value": 332,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Fuzzy Match - Threshold 0.8",
            "value": 218,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Multi-term Search - Exact match",
            "value": 543,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Case Sensitive scan",
            "value": 758,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Normalized scan",
            "value": 507,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Simple property sort (String path)",
            "value": 22041,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Multi-criteria sort (Multi-keys)",
            "value": 36399,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Deep nested path sort (Deep path)",
            "value": 96987,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 24345,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Custom callback function sort (SortKeyFn)",
            "value": 114253,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With explicit collator instance",
            "value": 15738,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With custom sensitivity options (Cache key generation)",
            "value": 15404,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Simple property sort (String path)",
            "value": 163,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Multi-criteria sort (Multi-keys)",
            "value": 234,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Deep nested path sort (Deep path)",
            "value": 582,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 163,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Custom callback function sort (SortKeyFn)",
            "value": 715,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With explicit collator instance",
            "value": 103,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With custom sensitivity options (Cache key generation)",
            "value": 103,
            "unit": "hz"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "committer": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "id": "62323b7dde7636a6359b41467b5f143ace899389",
          "message": "chore(deps-dev): bump vitest from 4.1.11 to 4.1.12",
          "timestamp": "2026-08-22T19:09:53Z",
          "url": "https://github.com/GabrielleMi/dev-vault/pull/94/commits/62323b7dde7636a6359b41467b5f143ace899389"
        },
        "date": 1792802101119,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "test/object.bench.ts > getEntry() > Simple access (1 level)",
            "value": 6868778,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep nested path (4 levels)",
            "value": 5094647,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Array access",
            "value": 5607739,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep complex mixed path",
            "value": 4983695,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Early failure (Non-existent path in the middle)",
            "value": 5438095,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Edge case (Empty string key)",
            "value": 10881260,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Simple key",
            "value": 58502,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Deep path (3 levels)",
            "value": 34675,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Fuzzy Match - Threshold 0.8",
            "value": 23453,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Multi-term Search - Exact match",
            "value": 59495,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Case Sensitive scan",
            "value": 84494,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Normalized scan",
            "value": 51980,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Simple key",
            "value": 477,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Deep path (3 levels)",
            "value": 350,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Fuzzy Match - Threshold 0.8",
            "value": 223,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Multi-term Search - Exact match",
            "value": 548,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Case Sensitive scan",
            "value": 783,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Normalized scan",
            "value": 480,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Simple property sort (String path)",
            "value": 25392,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Multi-criteria sort (Multi-keys)",
            "value": 35734,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Deep nested path sort (Deep path)",
            "value": 95597,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 24083,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Custom callback function sort (SortKeyFn)",
            "value": 114784,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With explicit collator instance",
            "value": 15778,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With custom sensitivity options (Cache key generation)",
            "value": 15386,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Simple property sort (String path)",
            "value": 162,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Multi-criteria sort (Multi-keys)",
            "value": 243,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Deep nested path sort (Deep path)",
            "value": 583,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 166,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Custom callback function sort (SortKeyFn)",
            "value": 732,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With explicit collator instance",
            "value": 104,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With custom sensitivity options (Cache key generation)",
            "value": 104,
            "unit": "hz"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "committer": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "id": "41667f09284122633c3da45b4267b1b6695d402e",
          "message": "chore(deps-dev): bump @vitest/coverage-v8 from 4.1.11 to 4.1.12",
          "timestamp": "2026-08-22T19:09:53Z",
          "url": "https://github.com/GabrielleMi/dev-vault/pull/95/commits/41667f09284122633c3da45b4267b1b6695d402e"
        },
        "date": 1792802118638,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "test/object.bench.ts > getEntry() > Simple access (1 level)",
            "value": 6856756,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep nested path (4 levels)",
            "value": 5142193,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Array access",
            "value": 5684700,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep complex mixed path",
            "value": 5069139,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Early failure (Non-existent path in the middle)",
            "value": 5473366,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Edge case (Empty string key)",
            "value": 10984207,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Simple key",
            "value": 59684,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Deep path (3 levels)",
            "value": 35212,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Fuzzy Match - Threshold 0.8",
            "value": 23581,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Multi-term Search - Exact match",
            "value": 59810,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Case Sensitive scan",
            "value": 84505,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Normalized scan",
            "value": 52427,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Simple key",
            "value": 486,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Deep path (3 levels)",
            "value": 353,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Fuzzy Match - Threshold 0.8",
            "value": 219,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Multi-term Search - Exact match",
            "value": 563,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Case Sensitive scan",
            "value": 813,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Normalized scan",
            "value": 489,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Simple property sort (String path)",
            "value": 24240,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Multi-criteria sort (Multi-keys)",
            "value": 35439,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Deep nested path sort (Deep path)",
            "value": 94776,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 24782,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Custom callback function sort (SortKeyFn)",
            "value": 115485,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With explicit collator instance",
            "value": 15748,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With custom sensitivity options (Cache key generation)",
            "value": 15291,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Simple property sort (String path)",
            "value": 163,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Multi-criteria sort (Multi-keys)",
            "value": 244,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Deep nested path sort (Deep path)",
            "value": 554,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 161,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Custom callback function sort (SortKeyFn)",
            "value": 669,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With explicit collator instance",
            "value": 105,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With custom sensitivity options (Cache key generation)",
            "value": 104,
            "unit": "hz"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "committer": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "id": "cff6192ae480148c3120d0494a1165fce9bf11db",
          "message": "chore(deps): bump @vitest/mocker from 4.1.11 to 4.1.12",
          "timestamp": "2026-08-22T19:09:53Z",
          "url": "https://github.com/GabrielleMi/dev-vault/pull/96/commits/cff6192ae480148c3120d0494a1165fce9bf11db"
        },
        "date": 1792923088639,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "test/object.bench.ts > getEntry() > Simple access (1 level)",
            "value": 6365627,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep nested path (4 levels)",
            "value": 4908973,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Array access",
            "value": 5388664,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep complex mixed path",
            "value": 4513078,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Early failure (Non-existent path in the middle)",
            "value": 5368765,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Edge case (Empty string key)",
            "value": 9834823,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Simple key",
            "value": 53785,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Deep path (3 levels)",
            "value": 34861,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Fuzzy Match - Threshold 0.8",
            "value": 22804,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Multi-term Search - Exact match",
            "value": 60996,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Case Sensitive scan",
            "value": 84246,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Normalized scan",
            "value": 51467,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Simple key",
            "value": 480,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Deep path (3 levels)",
            "value": 342,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Fuzzy Match - Threshold 0.8",
            "value": 210,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Multi-term Search - Exact match",
            "value": 557,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Case Sensitive scan",
            "value": 781,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Normalized scan",
            "value": 480,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Simple property sort (String path)",
            "value": 21947,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Multi-criteria sort (Multi-keys)",
            "value": 34451,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Deep nested path sort (Deep path)",
            "value": 95977,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 24558,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Custom callback function sort (SortKeyFn)",
            "value": 114174,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With explicit collator instance",
            "value": 15344,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With custom sensitivity options (Cache key generation)",
            "value": 15172,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Simple property sort (String path)",
            "value": 157,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Multi-criteria sort (Multi-keys)",
            "value": 236,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Deep nested path sort (Deep path)",
            "value": 561,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 154,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Custom callback function sort (SortKeyFn)",
            "value": 716,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With explicit collator instance",
            "value": 101,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With custom sensitivity options (Cache key generation)",
            "value": 102,
            "unit": "hz"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "committer": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "id": "bd675797059623de0067beb76ec01eef068f5802",
          "message": "chore(deps-dev): bump eslint from 10.12.0 to 10.16.0",
          "timestamp": "2026-08-22T19:09:53Z",
          "url": "https://github.com/GabrielleMi/dev-vault/pull/97/commits/bd675797059623de0067beb76ec01eef068f5802"
        },
        "date": 1796430827684,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "test/object.bench.ts > getEntry() > Simple access (1 level)",
            "value": 8666207,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep nested path (4 levels)",
            "value": 6108797,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Array access",
            "value": 6531414,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep complex mixed path",
            "value": 5915632,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Early failure (Non-existent path in the middle)",
            "value": 6738861,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Edge case (Empty string key)",
            "value": 12505180,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Simple key",
            "value": 73021,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Deep path (3 levels)",
            "value": 46567,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Fuzzy Match - Threshold 0.8",
            "value": 30687,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Multi-term Search - Exact match",
            "value": 72129,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Case Sensitive scan",
            "value": 106213,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Normalized scan",
            "value": 68677,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Simple key",
            "value": 633,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Deep path (3 levels)",
            "value": 451,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Fuzzy Match - Threshold 0.8",
            "value": 285,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Multi-term Search - Exact match",
            "value": 711,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Case Sensitive scan",
            "value": 1047,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Normalized scan",
            "value": 662,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Simple property sort (String path)",
            "value": 27342,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Multi-criteria sort (Multi-keys)",
            "value": 40361,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Deep nested path sort (Deep path)",
            "value": 109057,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 27169,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Custom callback function sort (SortKeyFn)",
            "value": 142009,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With explicit collator instance",
            "value": 17999,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With custom sensitivity options (Cache key generation)",
            "value": 17777,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Simple property sort (String path)",
            "value": 175,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Multi-criteria sort (Multi-keys)",
            "value": 263,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Deep nested path sort (Deep path)",
            "value": 658,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 179,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Custom callback function sort (SortKeyFn)",
            "value": 950,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With explicit collator instance",
            "value": 124,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With custom sensitivity options (Cache key generation)",
            "value": 122,
            "unit": "hz"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "committer": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "id": "745c3f58e454f50ca8f084aaa4497e06c90dce1f",
          "message": "chore(deps-dev): bump concurrently from 10.0.6 to 10.0.7",
          "timestamp": "2026-08-22T19:09:53Z",
          "url": "https://github.com/GabrielleMi/dev-vault/pull/98/commits/745c3f58e454f50ca8f084aaa4497e06c90dce1f"
        },
        "date": 1796430842541,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "test/object.bench.ts > getEntry() > Simple access (1 level)",
            "value": 9286495,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep nested path (4 levels)",
            "value": 7269315,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Array access",
            "value": 7382813,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep complex mixed path",
            "value": 6577438,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Early failure (Non-existent path in the middle)",
            "value": 7728443,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Edge case (Empty string key)",
            "value": 12945779,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Simple key",
            "value": 84508,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Deep path (3 levels)",
            "value": 51204,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Fuzzy Match - Threshold 0.8",
            "value": 38209,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Multi-term Search - Exact match",
            "value": 90139,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Case Sensitive scan",
            "value": 113282,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Normalized scan",
            "value": 75767,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Simple key",
            "value": 748,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Deep path (3 levels)",
            "value": 514,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Fuzzy Match - Threshold 0.8",
            "value": 340,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Multi-term Search - Exact match",
            "value": 859,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Case Sensitive scan",
            "value": 1118,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Normalized scan",
            "value": 729,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Simple property sort (String path)",
            "value": 34432,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Multi-criteria sort (Multi-keys)",
            "value": 47019,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Deep nested path sort (Deep path)",
            "value": 124323,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 33476,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Custom callback function sort (SortKeyFn)",
            "value": 144003,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With explicit collator instance",
            "value": 22515,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With custom sensitivity options (Cache key generation)",
            "value": 22242,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Simple property sort (String path)",
            "value": 218,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Multi-criteria sort (Multi-keys)",
            "value": 276,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Deep nested path sort (Deep path)",
            "value": 757,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 218,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Custom callback function sort (SortKeyFn)",
            "value": 924,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With explicit collator instance",
            "value": 146,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With custom sensitivity options (Cache key generation)",
            "value": 146,
            "unit": "hz"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "committer": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "id": "f8d435a8046666de1e7a8cd3620f5f5361d8e7a3",
          "message": "chore(deps-dev): bump typescript-eslint from 8.71.1 to 8.74.0",
          "timestamp": "2026-08-22T19:09:53Z",
          "url": "https://github.com/GabrielleMi/dev-vault/pull/99/commits/f8d435a8046666de1e7a8cd3620f5f5361d8e7a3"
        },
        "date": 1796430863950,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "test/object.bench.ts > getEntry() > Simple access (1 level)",
            "value": 8194385,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep nested path (4 levels)",
            "value": 5928540,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Array access",
            "value": 6155765,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep complex mixed path",
            "value": 5635194,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Early failure (Non-existent path in the middle)",
            "value": 6478703,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Edge case (Empty string key)",
            "value": 11453686,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Simple key",
            "value": 69692,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Deep path (3 levels)",
            "value": 41732,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Fuzzy Match - Threshold 0.8",
            "value": 31339,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Multi-term Search - Exact match",
            "value": 67813,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Case Sensitive scan",
            "value": 101228,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Normalized scan",
            "value": 66907,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Simple key",
            "value": 590,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Deep path (3 levels)",
            "value": 410,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Fuzzy Match - Threshold 0.8",
            "value": 293,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Multi-term Search - Exact match",
            "value": 686,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Case Sensitive scan",
            "value": 990,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Normalized scan",
            "value": 636,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Simple property sort (String path)",
            "value": 27719,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Multi-criteria sort (Multi-keys)",
            "value": 39828,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Deep nested path sort (Deep path)",
            "value": 108014,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 27105,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Custom callback function sort (SortKeyFn)",
            "value": 140051,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With explicit collator instance",
            "value": 17776,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With custom sensitivity options (Cache key generation)",
            "value": 17311,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Simple property sort (String path)",
            "value": 176,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Multi-criteria sort (Multi-keys)",
            "value": 262,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Deep nested path sort (Deep path)",
            "value": 644,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 179,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Custom callback function sort (SortKeyFn)",
            "value": 954,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With explicit collator instance",
            "value": 123,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With custom sensitivity options (Cache key generation)",
            "value": 123,
            "unit": "hz"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "committer": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "id": "bab19d6d30232a77d7363e7888a70cb61ecbf751",
          "message": "chore(deps-dev): bump globals from 17.13.0 to 17.15.0",
          "timestamp": "2026-08-22T19:09:53Z",
          "url": "https://github.com/GabrielleMi/dev-vault/pull/100/commits/bab19d6d30232a77d7363e7888a70cb61ecbf751"
        },
        "date": 1796430879278,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "test/object.bench.ts > getEntry() > Simple access (1 level)",
            "value": 7001309,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep nested path (4 levels)",
            "value": 5238803,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Array access",
            "value": 5502361,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep complex mixed path",
            "value": 4954378,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Early failure (Non-existent path in the middle)",
            "value": 5407029,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Edge case (Empty string key)",
            "value": 10354683,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Simple key",
            "value": 55586,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Deep path (3 levels)",
            "value": 32385,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Fuzzy Match - Threshold 0.8",
            "value": 23057,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Multi-term Search - Exact match",
            "value": 58882,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Case Sensitive scan",
            "value": 99090,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Normalized scan",
            "value": 56585,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Simple key",
            "value": 456,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Deep path (3 levels)",
            "value": 328,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Fuzzy Match - Threshold 0.8",
            "value": 218,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Multi-term Search - Exact match",
            "value": 553,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Case Sensitive scan",
            "value": 905,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Normalized scan",
            "value": 514,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Simple property sort (String path)",
            "value": 25332,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Multi-criteria sort (Multi-keys)",
            "value": 36408,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Deep nested path sort (Deep path)",
            "value": 96310,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 24648,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Custom callback function sort (SortKeyFn)",
            "value": 115246,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With explicit collator instance",
            "value": 15333,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With custom sensitivity options (Cache key generation)",
            "value": 15012,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Simple property sort (String path)",
            "value": 149,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Multi-criteria sort (Multi-keys)",
            "value": 238,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Deep nested path sort (Deep path)",
            "value": 583,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 157,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Custom callback function sort (SortKeyFn)",
            "value": 735,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With explicit collator instance",
            "value": 101,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With custom sensitivity options (Cache key generation)",
            "value": 102,
            "unit": "hz"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "committer": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "id": "36fba3ee781e3da4b1952fb1ad10f0f2e11522af",
          "message": "chore(deps-dev): bump @types/node from 26.6.5 to 26.6.11",
          "timestamp": "2026-08-22T19:09:53Z",
          "url": "https://github.com/GabrielleMi/dev-vault/pull/101/commits/36fba3ee781e3da4b1952fb1ad10f0f2e11522af"
        },
        "date": 1796430890479,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "test/object.bench.ts > getEntry() > Simple access (1 level)",
            "value": 14116746,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep nested path (4 levels)",
            "value": 11039431,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Array access",
            "value": 11559891,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep complex mixed path",
            "value": 10506761,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Early failure (Non-existent path in the middle)",
            "value": 12098499,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Edge case (Empty string key)",
            "value": 19613826,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Simple key",
            "value": 121829,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Deep path (3 levels)",
            "value": 74292,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Fuzzy Match - Threshold 0.8",
            "value": 57378,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Multi-term Search - Exact match",
            "value": 117703,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Case Sensitive scan",
            "value": 178359,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Normalized scan",
            "value": 121760,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Simple key",
            "value": 1080,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Deep path (3 levels)",
            "value": 748,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Fuzzy Match - Threshold 0.8",
            "value": 474,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Multi-term Search - Exact match",
            "value": 1144,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Case Sensitive scan",
            "value": 1761,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Normalized scan",
            "value": 1164,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Simple property sort (String path)",
            "value": 47897,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Multi-criteria sort (Multi-keys)",
            "value": 65530,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Deep nested path sort (Deep path)",
            "value": 178641,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 47652,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Custom callback function sort (SortKeyFn)",
            "value": 200651,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With explicit collator instance",
            "value": 30577,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With custom sensitivity options (Cache key generation)",
            "value": 30158,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Simple property sort (String path)",
            "value": 313,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Multi-criteria sort (Multi-keys)",
            "value": 460,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Deep nested path sort (Deep path)",
            "value": 1073,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 311,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Custom callback function sort (SortKeyFn)",
            "value": 1394,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With explicit collator instance",
            "value": 208,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With custom sensitivity options (Cache key generation)",
            "value": 207,
            "unit": "hz"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "committer": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "id": "7d3d81ade3f58d2ffd03585a70f58e1388abc184",
          "message": "chore(deps-dev): bump typescript-eslint from 8.71.1 to 8.75.0",
          "timestamp": "2026-08-22T19:09:53Z",
          "url": "https://github.com/GabrielleMi/dev-vault/pull/102/commits/7d3d81ade3f58d2ffd03585a70f58e1388abc184"
        },
        "date": 1797035796909,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "test/object.bench.ts > getEntry() > Simple access (1 level)",
            "value": 10854299,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep nested path (4 levels)",
            "value": 7552626,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Array access",
            "value": 8573252,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep complex mixed path",
            "value": 7695310,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Early failure (Non-existent path in the middle)",
            "value": 8545714,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Edge case (Empty string key)",
            "value": 14570142,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Simple key",
            "value": 91730,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Deep path (3 levels)",
            "value": 56002,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Fuzzy Match - Threshold 0.8",
            "value": 36385,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Multi-term Search - Exact match",
            "value": 82823,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Case Sensitive scan",
            "value": 134627,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Normalized scan",
            "value": 89561,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Simple key",
            "value": 774,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Deep path (3 levels)",
            "value": 556,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Fuzzy Match - Threshold 0.8",
            "value": 322,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Multi-term Search - Exact match",
            "value": 836,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Case Sensitive scan",
            "value": 1391,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Normalized scan",
            "value": 852,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Simple property sort (String path)",
            "value": 36345,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Multi-criteria sort (Multi-keys)",
            "value": 52023,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Deep nested path sort (Deep path)",
            "value": 140795,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 35557,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Custom callback function sort (SortKeyFn)",
            "value": 178050,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With explicit collator instance",
            "value": 23324,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With custom sensitivity options (Cache key generation)",
            "value": 23092,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Simple property sort (String path)",
            "value": 226,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Multi-criteria sort (Multi-keys)",
            "value": 331,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Deep nested path sort (Deep path)",
            "value": 799,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 227,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Custom callback function sort (SortKeyFn)",
            "value": 1194,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With explicit collator instance",
            "value": 159,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With custom sensitivity options (Cache key generation)",
            "value": 159,
            "unit": "hz"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "committer": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "id": "cd98051a72292239c31d35302139cc96c37b66d8",
          "message": "chore(deps-dev): bump @eslint/json from 2.1.1 to 2.1.2",
          "timestamp": "2026-08-22T19:09:53Z",
          "url": "https://github.com/GabrielleMi/dev-vault/pull/103/commits/cd98051a72292239c31d35302139cc96c37b66d8"
        },
        "date": 1797035818927,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "test/object.bench.ts > getEntry() > Simple access (1 level)",
            "value": 9144240,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep nested path (4 levels)",
            "value": 7022926,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Array access",
            "value": 7486721,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep complex mixed path",
            "value": 6687885,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Early failure (Non-existent path in the middle)",
            "value": 7558083,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Edge case (Empty string key)",
            "value": 13230957,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Simple key",
            "value": 82220,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Deep path (3 levels)",
            "value": 49728,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Fuzzy Match - Threshold 0.8",
            "value": 36892,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Multi-term Search - Exact match",
            "value": 85568,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Case Sensitive scan",
            "value": 109286,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Normalized scan",
            "value": 76106,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Simple key",
            "value": 733,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Deep path (3 levels)",
            "value": 506,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Fuzzy Match - Threshold 0.8",
            "value": 339,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Multi-term Search - Exact match",
            "value": 819,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Case Sensitive scan",
            "value": 1075,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Normalized scan",
            "value": 718,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Simple property sort (String path)",
            "value": 34555,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Multi-criteria sort (Multi-keys)",
            "value": 47706,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Deep nested path sort (Deep path)",
            "value": 126944,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 33573,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Custom callback function sort (SortKeyFn)",
            "value": 145025,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With explicit collator instance",
            "value": 22714,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With custom sensitivity options (Cache key generation)",
            "value": 22367,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Simple property sort (String path)",
            "value": 213,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Multi-criteria sort (Multi-keys)",
            "value": 311,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Deep nested path sort (Deep path)",
            "value": 761,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 213,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Custom callback function sort (SortKeyFn)",
            "value": 921,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With explicit collator instance",
            "value": 146,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With custom sensitivity options (Cache key generation)",
            "value": 146,
            "unit": "hz"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "committer": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "id": "d7795a48aa248200243ac5ad29292f49c05b42f6",
          "message": "chore(deps-dev): bump concurrently from 10.0.6 to 10.1.0",
          "timestamp": "2026-08-22T19:09:53Z",
          "url": "https://github.com/GabrielleMi/dev-vault/pull/104/commits/d7795a48aa248200243ac5ad29292f49c05b42f6"
        },
        "date": 1797035893343,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "test/object.bench.ts > getEntry() > Simple access (1 level)",
            "value": 12873774,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep nested path (4 levels)",
            "value": 10013309,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Array access",
            "value": 9733090,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep complex mixed path",
            "value": 9066848,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Early failure (Non-existent path in the middle)",
            "value": 9861459,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Edge case (Empty string key)",
            "value": 18112347,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Simple key",
            "value": 111893,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Deep path (3 levels)",
            "value": 69207,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Fuzzy Match - Threshold 0.8",
            "value": 49897,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Multi-term Search - Exact match",
            "value": 108184,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Case Sensitive scan",
            "value": 163529,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Normalized scan",
            "value": 110072,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Simple key",
            "value": 1010,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Deep path (3 levels)",
            "value": 701,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Fuzzy Match - Threshold 0.8",
            "value": 487,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Multi-term Search - Exact match",
            "value": 1052,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Case Sensitive scan",
            "value": 1617,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Normalized scan",
            "value": 1049,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Simple property sort (String path)",
            "value": 43726,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Multi-criteria sort (Multi-keys)",
            "value": 60705,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Deep nested path sort (Deep path)",
            "value": 160348,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 43354,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Custom callback function sort (SortKeyFn)",
            "value": 190125,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With explicit collator instance",
            "value": 28215,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With custom sensitivity options (Cache key generation)",
            "value": 27763,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Simple property sort (String path)",
            "value": 286,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Multi-criteria sort (Multi-keys)",
            "value": 425,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Deep nested path sort (Deep path)",
            "value": 988,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 282,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Custom callback function sort (SortKeyFn)",
            "value": 1260,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With explicit collator instance",
            "value": 191,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With custom sensitivity options (Cache key generation)",
            "value": 193,
            "unit": "hz"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "committer": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "id": "7c926d08e846ba21a5dbdb92f5ffdce850544a99",
          "message": "chore: migrate from ESLint to Biome 2.6.12 and update CI workflow",
          "timestamp": "2026-08-22T19:09:53Z",
          "url": "https://github.com/GabrielleMi/dev-vault/pull/105/commits/7c926d08e846ba21a5dbdb92f5ffdce850544a99"
        },
        "date": 1798490920428,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "test/object.bench.ts > getEntry() > Simple access (1 level)",
            "value": 9872269,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep nested path (4 levels)",
            "value": 7248035,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Array access",
            "value": 7532723,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep complex mixed path",
            "value": 6542603,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Early failure (Non-existent path in the middle)",
            "value": 7935381,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Edge case (Empty string key)",
            "value": 14902961,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Simple key",
            "value": 84733,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Deep path (3 levels)",
            "value": 53801,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Fuzzy Match - Threshold 0.8",
            "value": 35375,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Multi-term Search - Exact match",
            "value": 81602,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Case Sensitive scan",
            "value": 117680,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Normalized scan",
            "value": 77770,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Simple key",
            "value": 746,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Deep path (3 levels)",
            "value": 539,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Fuzzy Match - Threshold 0.8",
            "value": 333,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Multi-term Search - Exact match",
            "value": 799,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Case Sensitive scan",
            "value": 1166,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Normalized scan",
            "value": 732,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Simple property sort (String path)",
            "value": 32291,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Multi-criteria sort (Multi-keys)",
            "value": 45584,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Deep nested path sort (Deep path)",
            "value": 124551,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 30366,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Custom callback function sort (SortKeyFn)",
            "value": 159628,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With explicit collator instance",
            "value": 20101,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With custom sensitivity options (Cache key generation)",
            "value": 20068,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Simple property sort (String path)",
            "value": 203,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Multi-criteria sort (Multi-keys)",
            "value": 300,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Deep nested path sort (Deep path)",
            "value": 749,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 207,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Custom callback function sort (SortKeyFn)",
            "value": 1089,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With explicit collator instance",
            "value": 140,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With custom sensitivity options (Cache key generation)",
            "value": 139,
            "unit": "hz"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "committer": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "id": "05cf839f6d862d13f08405f1679be189cca7f564",
          "message": "chore(deps-dev): bump globals from 17.13.0 to 17.15.1",
          "timestamp": "2026-08-22T19:09:53Z",
          "url": "https://github.com/GabrielleMi/dev-vault/pull/100/commits/05cf839f6d862d13f08405f1679be189cca7f564"
        },
        "date": 1798491364785,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "test/object.bench.ts > getEntry() > Simple access (1 level)",
            "value": 9105106,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep nested path (4 levels)",
            "value": 7137711,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Array access",
            "value": 7499736,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep complex mixed path",
            "value": 6749023,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Early failure (Non-existent path in the middle)",
            "value": 7805139,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Edge case (Empty string key)",
            "value": 12992807,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Simple key",
            "value": 87305,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Deep path (3 levels)",
            "value": 47278,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Fuzzy Match - Threshold 0.8",
            "value": 37641,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Multi-term Search - Exact match",
            "value": 85521,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Case Sensitive scan",
            "value": 109447,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Normalized scan",
            "value": 82797,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Simple key",
            "value": 770,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Deep path (3 levels)",
            "value": 455,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Fuzzy Match - Threshold 0.8",
            "value": 328,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Multi-term Search - Exact match",
            "value": 810,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Case Sensitive scan",
            "value": 1087,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Normalized scan",
            "value": 749,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Simple property sort (String path)",
            "value": 34138,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Multi-criteria sort (Multi-keys)",
            "value": 47717,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Deep nested path sort (Deep path)",
            "value": 125266,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 33304,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Custom callback function sort (SortKeyFn)",
            "value": 144733,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With explicit collator instance",
            "value": 22545,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With custom sensitivity options (Cache key generation)",
            "value": 21936,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Simple property sort (String path)",
            "value": 214,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Multi-criteria sort (Multi-keys)",
            "value": 308,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Deep nested path sort (Deep path)",
            "value": 733,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 216,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Custom callback function sort (SortKeyFn)",
            "value": 925,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With explicit collator instance",
            "value": 143,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With custom sensitivity options (Cache key generation)",
            "value": 146,
            "unit": "hz"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "committer": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "id": "c0ec841754b1547bb93d2c279d3f6050066b56b3",
          "message": "chore(deps-dev): bump concurrently from 10.0.6 to 10.1.0",
          "timestamp": "2026-08-22T19:09:53Z",
          "url": "https://github.com/GabrielleMi/dev-vault/pull/104/commits/c0ec841754b1547bb93d2c279d3f6050066b56b3"
        },
        "date": 1798491367140,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "test/object.bench.ts > getEntry() > Simple access (1 level)",
            "value": 7154947,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep nested path (4 levels)",
            "value": 5365800,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Array access",
            "value": 5734728,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep complex mixed path",
            "value": 5172477,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Early failure (Non-existent path in the middle)",
            "value": 5786595,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Edge case (Empty string key)",
            "value": 11298433,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Simple key",
            "value": 58117,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Deep path (3 levels)",
            "value": 38204,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Fuzzy Match - Threshold 0.8",
            "value": 25502,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Multi-term Search - Exact match",
            "value": 59946,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Case Sensitive scan",
            "value": 98757,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Normalized scan",
            "value": 57082,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Simple key",
            "value": 527,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Deep path (3 levels)",
            "value": 376,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Fuzzy Match - Threshold 0.8",
            "value": 239,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Multi-term Search - Exact match",
            "value": 590,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Case Sensitive scan",
            "value": 979,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Normalized scan",
            "value": 555,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Simple property sort (String path)",
            "value": 26085,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Multi-criteria sort (Multi-keys)",
            "value": 37325,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Deep nested path sort (Deep path)",
            "value": 105275,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 25532,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Custom callback function sort (SortKeyFn)",
            "value": 124427,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With explicit collator instance",
            "value": 16056,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With custom sensitivity options (Cache key generation)",
            "value": 15718,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Simple property sort (String path)",
            "value": 164,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Multi-criteria sort (Multi-keys)",
            "value": 249,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Deep nested path sort (Deep path)",
            "value": 633,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 165,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Custom callback function sort (SortKeyFn)",
            "value": 804,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With explicit collator instance",
            "value": 107,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With custom sensitivity options (Cache key generation)",
            "value": 107,
            "unit": "hz"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "committer": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "id": "132bfdafec1c0f44a2f8554ca45cda4c4ca473bf",
          "message": "chore(deps-dev): bump @types/node from 26.6.5 to 26.6.12",
          "timestamp": "2026-08-22T19:09:53Z",
          "url": "https://github.com/GabrielleMi/dev-vault/pull/101/commits/132bfdafec1c0f44a2f8554ca45cda4c4ca473bf"
        },
        "date": 1798491453169,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "test/object.bench.ts > getEntry() > Simple access (1 level)",
            "value": 7191561,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep nested path (4 levels)",
            "value": 5240952,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Array access",
            "value": 5660738,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep complex mixed path",
            "value": 5078421,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Early failure (Non-existent path in the middle)",
            "value": 5428537,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Edge case (Empty string key)",
            "value": 10809054,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Simple key",
            "value": 55913,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Deep path (3 levels)",
            "value": 37040,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Fuzzy Match - Threshold 0.8",
            "value": 23983,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Multi-term Search - Exact match",
            "value": 61916,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Case Sensitive scan",
            "value": 95080,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Normalized scan",
            "value": 55609,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Simple key",
            "value": 500,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Deep path (3 levels)",
            "value": 369,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Fuzzy Match - Threshold 0.8",
            "value": 225,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Multi-term Search - Exact match",
            "value": 597,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Case Sensitive scan",
            "value": 853,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Normalized scan",
            "value": 526,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Simple property sort (String path)",
            "value": 25163,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Multi-criteria sort (Multi-keys)",
            "value": 34741,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Deep nested path sort (Deep path)",
            "value": 95222,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 23067,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Custom callback function sort (SortKeyFn)",
            "value": 114350,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With explicit collator instance",
            "value": 16150,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With custom sensitivity options (Cache key generation)",
            "value": 15639,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Simple property sort (String path)",
            "value": 164,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Multi-criteria sort (Multi-keys)",
            "value": 239,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Deep nested path sort (Deep path)",
            "value": 578,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 165,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Custom callback function sort (SortKeyFn)",
            "value": 732,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With explicit collator instance",
            "value": 108,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With custom sensitivity options (Cache key generation)",
            "value": 108,
            "unit": "hz"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "committer": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "id": "8d90315958303579854385c842645b76c2757f4c",
          "message": "chore(ci): update GitHub workflows, Dependabot, and dev dependencies",
          "timestamp": "2026-08-22T19:09:53Z",
          "url": "https://github.com/GabrielleMi/dev-vault/pull/106/commits/8d90315958303579854385c842645b76c2757f4c"
        },
        "date": 1798492066417,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "test/object.bench.ts > getEntry() > Simple access (1 level)",
            "value": 9129112,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep nested path (4 levels)",
            "value": 7377508,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Array access",
            "value": 7556004,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep complex mixed path",
            "value": 6945236,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Early failure (Non-existent path in the middle)",
            "value": 7766973,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Edge case (Empty string key)",
            "value": 14108093,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Simple key",
            "value": 92454,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Deep path (3 levels)",
            "value": 59189,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Fuzzy Match - Threshold 0.8",
            "value": 38147,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Multi-term Search - Exact match",
            "value": 86167,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Case Sensitive scan",
            "value": 111863,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Normalized scan",
            "value": 79225,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Simple key",
            "value": 785,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Deep path (3 levels)",
            "value": 561,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Fuzzy Match - Threshold 0.8",
            "value": 357,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Multi-term Search - Exact match",
            "value": 827,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Case Sensitive scan",
            "value": 1101,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Normalized scan",
            "value": 747,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Simple property sort (String path)",
            "value": 33353,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Multi-criteria sort (Multi-keys)",
            "value": 49606,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Deep nested path sort (Deep path)",
            "value": 125545,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 33063,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Custom callback function sort (SortKeyFn)",
            "value": 155466,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With explicit collator instance",
            "value": 22063,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With custom sensitivity options (Cache key generation)",
            "value": 21586,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Simple property sort (String path)",
            "value": 211,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Multi-criteria sort (Multi-keys)",
            "value": 322,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Deep nested path sort (Deep path)",
            "value": 772,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 217,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Custom callback function sort (SortKeyFn)",
            "value": 979,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With explicit collator instance",
            "value": 145,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With custom sensitivity options (Cache key generation)",
            "value": 143,
            "unit": "hz"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "committer": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "id": "581732e85c50357747a463ea447955bafe4d755b",
          "message": "chore(ci): update GitHub workflows, Dependabot, and dev dependencies",
          "timestamp": "2026-08-22T19:09:53Z",
          "url": "https://github.com/GabrielleMi/dev-vault/pull/106/commits/581732e85c50357747a463ea447955bafe4d755b"
        },
        "date": 1798492347131,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "test/object.bench.ts > getEntry() > Simple access (1 level)",
            "value": 8259761,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep nested path (4 levels)",
            "value": 6440761,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Array access",
            "value": 6908673,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep complex mixed path",
            "value": 5891316,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Early failure (Non-existent path in the middle)",
            "value": 6827672,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Edge case (Empty string key)",
            "value": 13297677,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Simple key",
            "value": 77807,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Deep path (3 levels)",
            "value": 46129,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Fuzzy Match - Threshold 0.8",
            "value": 28594,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Multi-term Search - Exact match",
            "value": 69233,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Case Sensitive scan",
            "value": 103339,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Normalized scan",
            "value": 69284,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Simple key",
            "value": 673,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Deep path (3 levels)",
            "value": 447,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Fuzzy Match - Threshold 0.8",
            "value": 276,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Multi-term Search - Exact match",
            "value": 686,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Case Sensitive scan",
            "value": 1036,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Normalized scan",
            "value": 654,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Simple property sort (String path)",
            "value": 28686,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Multi-criteria sort (Multi-keys)",
            "value": 41058,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Deep nested path sort (Deep path)",
            "value": 100230,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 28394,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Custom callback function sort (SortKeyFn)",
            "value": 141890,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With explicit collator instance",
            "value": 18387,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With custom sensitivity options (Cache key generation)",
            "value": 17852,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Simple property sort (String path)",
            "value": 187,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Multi-criteria sort (Multi-keys)",
            "value": 276,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Deep nested path sort (Deep path)",
            "value": 618,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 188,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Custom callback function sort (SortKeyFn)",
            "value": 982,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With explicit collator instance",
            "value": 127,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With custom sensitivity options (Cache key generation)",
            "value": 127,
            "unit": "hz"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "committer": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "id": "3a17357cdfe64c3fbb760174dcda155b449cbdfa",
          "message": "chore(deps): bump actions/labeler from 5 to 7",
          "timestamp": "2026-08-22T19:09:53Z",
          "url": "https://github.com/GabrielleMi/dev-vault/pull/107/commits/3a17357cdfe64c3fbb760174dcda155b449cbdfa"
        },
        "date": 1798492555399,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "test/object.bench.ts > getEntry() > Simple access (1 level)",
            "value": 9149061,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep nested path (4 levels)",
            "value": 7450294,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Array access",
            "value": 7572755,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep complex mixed path",
            "value": 6868579,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Early failure (Non-existent path in the middle)",
            "value": 8085311,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Edge case (Empty string key)",
            "value": 15351731,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Simple key",
            "value": 87399,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Deep path (3 levels)",
            "value": 57084,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Fuzzy Match - Threshold 0.8",
            "value": 39248,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Multi-term Search - Exact match",
            "value": 83887,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Case Sensitive scan",
            "value": 108173,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Normalized scan",
            "value": 77579,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Simple key",
            "value": 783,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Deep path (3 levels)",
            "value": 533,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Fuzzy Match - Threshold 0.8",
            "value": 344,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Multi-term Search - Exact match",
            "value": 798,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Case Sensitive scan",
            "value": 1089,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Normalized scan",
            "value": 739,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Simple property sort (String path)",
            "value": 34984,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Multi-criteria sort (Multi-keys)",
            "value": 48940,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Deep nested path sort (Deep path)",
            "value": 123772,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 33683,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Custom callback function sort (SortKeyFn)",
            "value": 152195,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With explicit collator instance",
            "value": 23213,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With custom sensitivity options (Cache key generation)",
            "value": 22626,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Simple property sort (String path)",
            "value": 219,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Multi-criteria sort (Multi-keys)",
            "value": 319,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Deep nested path sort (Deep path)",
            "value": 764,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 224,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Custom callback function sort (SortKeyFn)",
            "value": 995,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With explicit collator instance",
            "value": 150,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With custom sensitivity options (Cache key generation)",
            "value": 148,
            "unit": "hz"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "committer": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "id": "d1afb80d9be5397b45fcde86cb9daf70e556e70c",
          "message": "chore(deps): bump github/codeql-action from 3 to 4",
          "timestamp": "2026-08-22T19:09:53Z",
          "url": "https://github.com/GabrielleMi/dev-vault/pull/108/commits/d1afb80d9be5397b45fcde86cb9daf70e556e70c"
        },
        "date": 1798492568537,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "test/object.bench.ts > getEntry() > Simple access (1 level)",
            "value": 8750423,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep nested path (4 levels)",
            "value": 6645499,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Array access",
            "value": 7120572,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep complex mixed path",
            "value": 6372943,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Early failure (Non-existent path in the middle)",
            "value": 7293434,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Edge case (Empty string key)",
            "value": 13716050,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Simple key",
            "value": 80667,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Deep path (3 levels)",
            "value": 47441,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Fuzzy Match - Threshold 0.8",
            "value": 31064,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Multi-term Search - Exact match",
            "value": 71877,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Case Sensitive scan",
            "value": 103620,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Normalized scan",
            "value": 70690,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Simple key",
            "value": 689,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Deep path (3 levels)",
            "value": 455,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Fuzzy Match - Threshold 0.8",
            "value": 289,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Multi-term Search - Exact match",
            "value": 708,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Case Sensitive scan",
            "value": 1079,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Normalized scan",
            "value": 669,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Simple property sort (String path)",
            "value": 29884,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Multi-criteria sort (Multi-keys)",
            "value": 42482,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Deep nested path sort (Deep path)",
            "value": 108878,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 29074,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Custom callback function sort (SortKeyFn)",
            "value": 148045,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With explicit collator instance",
            "value": 18693,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With custom sensitivity options (Cache key generation)",
            "value": 17931,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Simple property sort (String path)",
            "value": 182,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Multi-criteria sort (Multi-keys)",
            "value": 273,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Deep nested path sort (Deep path)",
            "value": 601,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 185,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Custom callback function sort (SortKeyFn)",
            "value": 1008,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With explicit collator instance",
            "value": 129,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With custom sensitivity options (Cache key generation)",
            "value": 130,
            "unit": "hz"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "committer": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "id": "b62b823a0be672c03fa3be33ce9d19441bedffdb",
          "message": "chore(deps): bump actions/setup-node from 4 to 7",
          "timestamp": "2026-08-22T19:09:53Z",
          "url": "https://github.com/GabrielleMi/dev-vault/pull/110/commits/b62b823a0be672c03fa3be33ce9d19441bedffdb"
        },
        "date": 1798492571284,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "test/object.bench.ts > getEntry() > Simple access (1 level)",
            "value": 9639598,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep nested path (4 levels)",
            "value": 7464156,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Array access",
            "value": 8041676,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep complex mixed path",
            "value": 7223432,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Early failure (Non-existent path in the middle)",
            "value": 8238371,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Edge case (Empty string key)",
            "value": 17138248,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Simple key",
            "value": 93491,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Deep path (3 levels)",
            "value": 59573,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Fuzzy Match - Threshold 0.8",
            "value": 37497,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Multi-term Search - Exact match",
            "value": 87108,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Case Sensitive scan",
            "value": 115607,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Normalized scan",
            "value": 77903,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Simple key",
            "value": 765,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Deep path (3 levels)",
            "value": 572,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Fuzzy Match - Threshold 0.8",
            "value": 346,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Multi-term Search - Exact match",
            "value": 839,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Case Sensitive scan",
            "value": 1130,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Normalized scan",
            "value": 765,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Simple property sort (String path)",
            "value": 35288,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Multi-criteria sort (Multi-keys)",
            "value": 48966,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Deep nested path sort (Deep path)",
            "value": 122021,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 34928,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Custom callback function sort (SortKeyFn)",
            "value": 151792,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With explicit collator instance",
            "value": 23229,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With custom sensitivity options (Cache key generation)",
            "value": 22209,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Simple property sort (String path)",
            "value": 215,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Multi-criteria sort (Multi-keys)",
            "value": 315,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Deep nested path sort (Deep path)",
            "value": 755,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 224,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Custom callback function sort (SortKeyFn)",
            "value": 973,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With explicit collator instance",
            "value": 146,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With custom sensitivity options (Cache key generation)",
            "value": 147,
            "unit": "hz"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "committer": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "id": "f1e9406bac534fffe5c31aaa1e5aaeae4349aea5",
          "message": "chore(deps): bump actions/checkout from 4 to 7",
          "timestamp": "2026-08-22T19:09:53Z",
          "url": "https://github.com/GabrielleMi/dev-vault/pull/109/commits/f1e9406bac534fffe5c31aaa1e5aaeae4349aea5"
        },
        "date": 1798492573482,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "test/object.bench.ts > getEntry() > Simple access (1 level)",
            "value": 7687405,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep nested path (4 levels)",
            "value": 5755583,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Array access",
            "value": 5963237,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep complex mixed path",
            "value": 5507075,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Early failure (Non-existent path in the middle)",
            "value": 6016724,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Edge case (Empty string key)",
            "value": 13037344,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Simple key",
            "value": 62714,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Deep path (3 levels)",
            "value": 39397,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Fuzzy Match - Threshold 0.8",
            "value": 24867,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Multi-term Search - Exact match",
            "value": 59204,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Case Sensitive scan",
            "value": 80405,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Normalized scan",
            "value": 56194,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Simple key",
            "value": 551,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Deep path (3 levels)",
            "value": 397,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Fuzzy Match - Threshold 0.8",
            "value": 239,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Multi-term Search - Exact match",
            "value": 564,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Case Sensitive scan",
            "value": 777,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Normalized scan",
            "value": 500,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Simple property sort (String path)",
            "value": 20937,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Multi-criteria sort (Multi-keys)",
            "value": 33649,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Deep nested path sort (Deep path)",
            "value": 95736,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 20004,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Custom callback function sort (SortKeyFn)",
            "value": 123856,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With explicit collator instance",
            "value": 14942,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With custom sensitivity options (Cache key generation)",
            "value": 14666,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Simple property sort (String path)",
            "value": 143,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Multi-criteria sort (Multi-keys)",
            "value": 228,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Deep nested path sort (Deep path)",
            "value": 590,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 142,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Custom callback function sort (SortKeyFn)",
            "value": 801,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With explicit collator instance",
            "value": 102,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With custom sensitivity options (Cache key generation)",
            "value": 102,
            "unit": "hz"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "committer": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "id": "9b1ef05ec4943e17e639a111ddc36d2d82d2a30a",
          "message": "chore(deps): bump actions/configure-pages from 5 to 6",
          "timestamp": "2026-08-22T19:09:53Z",
          "url": "https://github.com/GabrielleMi/dev-vault/pull/111/commits/9b1ef05ec4943e17e639a111ddc36d2d82d2a30a"
        },
        "date": 1798492575874,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "test/object.bench.ts > getEntry() > Simple access (1 level)",
            "value": 8587168,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep nested path (4 levels)",
            "value": 6441180,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Array access",
            "value": 7141766,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep complex mixed path",
            "value": 6070866,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Early failure (Non-existent path in the middle)",
            "value": 6877991,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Edge case (Empty string key)",
            "value": 12738430,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Simple key",
            "value": 77307,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Deep path (3 levels)",
            "value": 47810,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Fuzzy Match - Threshold 0.8",
            "value": 30285,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Multi-term Search - Exact match",
            "value": 69501,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Case Sensitive scan",
            "value": 96882,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Normalized scan",
            "value": 70945,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Simple key",
            "value": 682,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Deep path (3 levels)",
            "value": 453,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Fuzzy Match - Threshold 0.8",
            "value": 280,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Multi-term Search - Exact match",
            "value": 705,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Case Sensitive scan",
            "value": 1069,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Normalized scan",
            "value": 662,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Simple property sort (String path)",
            "value": 29865,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Multi-criteria sort (Multi-keys)",
            "value": 42480,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Deep nested path sort (Deep path)",
            "value": 106409,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 29118,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Custom callback function sort (SortKeyFn)",
            "value": 147348,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With explicit collator instance",
            "value": 18821,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With custom sensitivity options (Cache key generation)",
            "value": 18028,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Simple property sort (String path)",
            "value": 190,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Multi-criteria sort (Multi-keys)",
            "value": 281,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Deep nested path sort (Deep path)",
            "value": 630,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 192,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Custom callback function sort (SortKeyFn)",
            "value": 1014,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With explicit collator instance",
            "value": 127,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With custom sensitivity options (Cache key generation)",
            "value": 129,
            "unit": "hz"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "committer": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "id": "97a9d067ed74685010ed6fdb3f007dfbd0984e58",
          "message": "chore(deps): bump actions/checkout from 4 to 7",
          "timestamp": "2026-08-22T19:09:53Z",
          "url": "https://github.com/GabrielleMi/dev-vault/pull/109/commits/97a9d067ed74685010ed6fdb3f007dfbd0984e58"
        },
        "date": 1798492876769,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "test/object.bench.ts > getEntry() > Simple access (1 level)",
            "value": 9053344,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep nested path (4 levels)",
            "value": 6897015,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Array access",
            "value": 7293623,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep complex mixed path",
            "value": 6645163,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Early failure (Non-existent path in the middle)",
            "value": 7514818,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Edge case (Empty string key)",
            "value": 16397347,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Simple key",
            "value": 105163,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Deep path (3 levels)",
            "value": 61821,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Fuzzy Match - Threshold 0.8",
            "value": 35557,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Multi-term Search - Exact match",
            "value": 94732,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Case Sensitive scan",
            "value": 134978,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Normalized scan",
            "value": 94749,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Simple key",
            "value": 912,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Deep path (3 levels)",
            "value": 613,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Fuzzy Match - Threshold 0.8",
            "value": 341,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Multi-term Search - Exact match",
            "value": 947,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Case Sensitive scan",
            "value": 1391,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Normalized scan",
            "value": 904,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Simple property sort (String path)",
            "value": 36874,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Multi-criteria sort (Multi-keys)",
            "value": 54468,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Deep nested path sort (Deep path)",
            "value": 132381,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 37998,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Custom callback function sort (SortKeyFn)",
            "value": 181774,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With explicit collator instance",
            "value": 24465,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With custom sensitivity options (Cache key generation)",
            "value": 23997,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Simple property sort (String path)",
            "value": 225,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Multi-criteria sort (Multi-keys)",
            "value": 356,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Deep nested path sort (Deep path)",
            "value": 761,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 241,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Custom callback function sort (SortKeyFn)",
            "value": 1219,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With explicit collator instance",
            "value": 166,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With custom sensitivity options (Cache key generation)",
            "value": 164,
            "unit": "hz"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "committer": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "id": "81947d132ac0577abe047bfa5e21559c62d39e3a",
          "message": "chore(deps-dev): bump @vitest/coverage-v8 from 4.1.11 to 4.1.12",
          "timestamp": "2026-08-22T19:09:53Z",
          "url": "https://github.com/GabrielleMi/dev-vault/pull/95/commits/81947d132ac0577abe047bfa5e21559c62d39e3a"
        },
        "date": 1798493658373,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "test/object.bench.ts > getEntry() > Simple access (1 level)",
            "value": 7865001,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep nested path (4 levels)",
            "value": 6339329,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Array access",
            "value": 6590299,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep complex mixed path",
            "value": 5872451,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Early failure (Non-existent path in the middle)",
            "value": 6958977,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Edge case (Empty string key)",
            "value": 13277520,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Simple key",
            "value": 72602,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Deep path (3 levels)",
            "value": 42036,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Fuzzy Match - Threshold 0.8",
            "value": 25765,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Multi-term Search - Exact match",
            "value": 66506,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Case Sensitive scan",
            "value": 94202,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Normalized scan",
            "value": 65140,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Simple key",
            "value": 627,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Deep path (3 levels)",
            "value": 436,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Fuzzy Match - Threshold 0.8",
            "value": 252,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Multi-term Search - Exact match",
            "value": 651,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Case Sensitive scan",
            "value": 912,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Normalized scan",
            "value": 611,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Simple property sort (String path)",
            "value": 28604,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Multi-criteria sort (Multi-keys)",
            "value": 41233,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Deep nested path sort (Deep path)",
            "value": 101906,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 27681,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Custom callback function sort (SortKeyFn)",
            "value": 143158,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With explicit collator instance",
            "value": 18224,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With custom sensitivity options (Cache key generation)",
            "value": 17575,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Simple property sort (String path)",
            "value": 183,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Multi-criteria sort (Multi-keys)",
            "value": 275,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Deep nested path sort (Deep path)",
            "value": 597,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 176,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Custom callback function sort (SortKeyFn)",
            "value": 966,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With explicit collator instance",
            "value": 121,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With custom sensitivity options (Cache key generation)",
            "value": 121,
            "unit": "hz"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "committer": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "id": "a1af79710f59181bce083cf85285c2aacbcba3e5",
          "message": "chore(deps): bump actions/checkout from 4 to 7",
          "timestamp": "2026-08-22T19:09:53Z",
          "url": "https://github.com/GabrielleMi/dev-vault/pull/109/commits/a1af79710f59181bce083cf85285c2aacbcba3e5"
        },
        "date": 1798513528955,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "test/object.bench.ts > getEntry() > Simple access (1 level)",
            "value": 7615077,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep nested path (4 levels)",
            "value": 5638215,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Array access",
            "value": 5941892,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep complex mixed path",
            "value": 5431609,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Early failure (Non-existent path in the middle)",
            "value": 6244117,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Edge case (Empty string key)",
            "value": 13277739,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Simple key",
            "value": 68027,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Deep path (3 levels)",
            "value": 37814,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Fuzzy Match - Threshold 0.8",
            "value": 24059,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Multi-term Search - Exact match",
            "value": 60469,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Case Sensitive scan",
            "value": 85550,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Normalized scan",
            "value": 59537,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Simple key",
            "value": 574,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Deep path (3 levels)",
            "value": 396,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Fuzzy Match - Threshold 0.8",
            "value": 223,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Multi-term Search - Exact match",
            "value": 600,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Case Sensitive scan",
            "value": 799,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Normalized scan",
            "value": 547,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Simple property sort (String path)",
            "value": 20946,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Multi-criteria sort (Multi-keys)",
            "value": 33289,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Deep nested path sort (Deep path)",
            "value": 99581,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 20473,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Custom callback function sort (SortKeyFn)",
            "value": 121992,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With explicit collator instance",
            "value": 14393,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With custom sensitivity options (Cache key generation)",
            "value": 14196,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Simple property sort (String path)",
            "value": 138,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Multi-criteria sort (Multi-keys)",
            "value": 228,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Deep nested path sort (Deep path)",
            "value": 586,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 142,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Custom callback function sort (SortKeyFn)",
            "value": 804,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With explicit collator instance",
            "value": 99,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With custom sensitivity options (Cache key generation)",
            "value": 99,
            "unit": "hz"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "committer": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "id": "b32d9ab9edd066c729335e5277520942f3ebaa96",
          "message": "chore(deps): bump actions/setup-node from 4 to 7",
          "timestamp": "2026-08-22T19:09:53Z",
          "url": "https://github.com/GabrielleMi/dev-vault/pull/110/commits/b32d9ab9edd066c729335e5277520942f3ebaa96"
        },
        "date": 1798513751908,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "test/object.bench.ts > getEntry() > Simple access (1 level)",
            "value": 10349586,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep nested path (4 levels)",
            "value": 8115067,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Array access",
            "value": 8495732,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Deep complex mixed path",
            "value": 7478266,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Early failure (Non-existent path in the middle)",
            "value": 8748755,
            "unit": "hz"
          },
          {
            "name": "test/object.bench.ts > getEntry() > Edge case (Empty string key)",
            "value": 15514748,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Simple key",
            "value": 106556,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Exact Match - Deep path (3 levels)",
            "value": 60986,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Fuzzy Match - Threshold 0.8",
            "value": 33632,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Multi-term Search - Exact match",
            "value": 94567,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Case Sensitive scan",
            "value": 134301,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 1 (100 items) > Normalized scan",
            "value": 94523,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Simple key",
            "value": 911,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Exact Match - Deep path (3 levels)",
            "value": 595,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Fuzzy Match - Threshold 0.8",
            "value": 344,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Multi-term Search - Exact match",
            "value": 933,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Case Sensitive scan",
            "value": 1397,
            "unit": "hz"
          },
          {
            "name": "test/search.bench.ts > search() - Dataset 2 (10000 items) > Normalized scan",
            "value": 904,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Simple property sort (String path)",
            "value": 38417,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Multi-criteria sort (Multi-keys)",
            "value": 55747,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Deep nested path sort (Deep path)",
            "value": 133433,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 37707,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > Custom callback function sort (SortKeyFn)",
            "value": 181340,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With explicit collator instance",
            "value": 24460,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 1 (100 items) > With custom sensitivity options (Cache key generation)",
            "value": 23859,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Simple property sort (String path)",
            "value": 232,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Multi-criteria sort (Multi-keys)",
            "value": 357,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Deep nested path sort (Deep path)",
            "value": 762,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Specific key configuration sort (SortKeyConfig)",
            "value": 237,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > Custom callback function sort (SortKeyFn)",
            "value": 1227,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With explicit collator instance",
            "value": 164,
            "unit": "hz"
          },
          {
            "name": "test/sort.bench.ts > sort() - Dataset 2 (10000 items) > With custom sensitivity options (Cache key generation)",
            "value": 162,
            "unit": "hz"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "committer": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "id": "3cda94d0ddb29ce6f1a254b13ff2452da15e385b",
          "message": "feat(core): add percentOf utility func",
          "timestamp": "2026-08-22T19:09:53Z",
          "url": "https://github.com/GabrielleMi/dev-vault/pull/112/commits/3cda94d0ddb29ce6f1a254b13ff2452da15e385b"
        },
        "date": 1798524883323,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "getEntry()",
            "value": 31640.793307,
            "unit": "ms"
          },
          {
            "name": "search() - Dataset 1 (100 items)",
            "value": 13773.287231,
            "unit": "ms"
          },
          {
            "name": "search() - Dataset 2 (10000 items)",
            "value": 13547.819587,
            "unit": "ms"
          },
          {
            "name": "sort() - Dataset 1 (100 items)",
            "value": 12002.614729,
            "unit": "ms"
          },
          {
            "name": "sort() - Dataset 2 (10000 items)",
            "value": 11815.903091,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "committer": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "id": "58e27f217f5abbe0391a6861572a142bd961573c",
          "message": "chore(deps): bump actions/upload-artifact from 4 to 7",
          "timestamp": "2026-08-22T19:09:53Z",
          "url": "https://github.com/GabrielleMi/dev-vault/pull/113/commits/58e27f217f5abbe0391a6861572a142bd961573c"
        },
        "date": 1798525140522,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "getEntry()",
            "value": 31395.911605,
            "unit": "ms"
          },
          {
            "name": "search() - Dataset 1 (100 items)",
            "value": 13747.499797,
            "unit": "ms"
          },
          {
            "name": "search() - Dataset 2 (10000 items)",
            "value": 13556.419660999998,
            "unit": "ms"
          },
          {
            "name": "sort() - Dataset 1 (100 items)",
            "value": 11989.828285,
            "unit": "ms"
          },
          {
            "name": "sort() - Dataset 2 (10000 items)",
            "value": 11856.72743,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "committer": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "id": "7937d4ced23af4101c25253b6c133e4e0c0dfa35",
          "message": "chore(deps): bump actions/upload-pages-artifact from 3 to 5",
          "timestamp": "2026-08-22T19:09:53Z",
          "url": "https://github.com/GabrielleMi/dev-vault/pull/114/commits/7937d4ced23af4101c25253b6c133e4e0c0dfa35"
        },
        "date": 1798525145234,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "getEntry()",
            "value": 31495.673769,
            "unit": "ms"
          },
          {
            "name": "search() - Dataset 1 (100 items)",
            "value": 13764.782243,
            "unit": "ms"
          },
          {
            "name": "search() - Dataset 2 (10000 items)",
            "value": 13528.954786000002,
            "unit": "ms"
          },
          {
            "name": "sort() - Dataset 1 (100 items)",
            "value": 12006.930381,
            "unit": "ms"
          },
          {
            "name": "sort() - Dataset 2 (10000 items)",
            "value": 11813.609892999999,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "committer": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "id": "492f29e2dfbfd9c87ce1fdf6d7025b3790d9be7e",
          "message": "chore(deps): bump changesets/action from 1 to 2",
          "timestamp": "2026-08-22T19:09:53Z",
          "url": "https://github.com/GabrielleMi/dev-vault/pull/116/commits/492f29e2dfbfd9c87ce1fdf6d7025b3790d9be7e"
        },
        "date": 1798525159217,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "getEntry()",
            "value": 30581.767213,
            "unit": "ms"
          },
          {
            "name": "search() - Dataset 1 (100 items)",
            "value": 13744.785801,
            "unit": "ms"
          },
          {
            "name": "search() - Dataset 2 (10000 items)",
            "value": 13554.482633000001,
            "unit": "ms"
          },
          {
            "name": "sort() - Dataset 1 (100 items)",
            "value": 11986.741390000001,
            "unit": "ms"
          },
          {
            "name": "sort() - Dataset 2 (10000 items)",
            "value": 11846.431843000002,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "committer": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "id": "35d4e3104a2a11471251c808255275bbc2b323a2",
          "message": "chore(deps): bump pnpm/action-setup from 4 to 6",
          "timestamp": "2026-08-22T19:09:53Z",
          "url": "https://github.com/GabrielleMi/dev-vault/pull/115/commits/35d4e3104a2a11471251c808255275bbc2b323a2"
        },
        "date": 1798525174339,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "getEntry()",
            "value": 31426.967417,
            "unit": "ms"
          },
          {
            "name": "search() - Dataset 1 (100 items)",
            "value": 13771.090171,
            "unit": "ms"
          },
          {
            "name": "search() - Dataset 2 (10000 items)",
            "value": 13546.122254999998,
            "unit": "ms"
          },
          {
            "name": "sort() - Dataset 1 (100 items)",
            "value": 11994.172387,
            "unit": "ms"
          },
          {
            "name": "sort() - Dataset 2 (10000 items)",
            "value": 11823.393426999999,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "committer": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "id": "5fb7db5db114ecf6856a268dd1cbcb7f1d1247c7",
          "message": "ci: streamline workflows, add build gate and dependabot auto-merge",
          "timestamp": "2026-08-22T19:09:53Z",
          "url": "https://github.com/GabrielleMi/dev-vault/pull/117/commits/5fb7db5db114ecf6856a268dd1cbcb7f1d1247c7"
        },
        "date": 1798561700507,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "getEntry()",
            "value": 31129.457557,
            "unit": "ms"
          },
          {
            "name": "search() - Dataset 1 (100 items)",
            "value": 13776.449476,
            "unit": "ms"
          },
          {
            "name": "search() - Dataset 2 (10000 items)",
            "value": 13544.213855000002,
            "unit": "ms"
          },
          {
            "name": "sort() - Dataset 1 (100 items)",
            "value": 12014.125796999999,
            "unit": "ms"
          },
          {
            "name": "sort() - Dataset 2 (10000 items)",
            "value": 11832.711868999999,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "committer": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "id": "1820bbe74a2a19bd58f0bdc5908e7941d0c26246",
          "message": "Version Packages",
          "timestamp": "2026-08-22T19:09:53Z",
          "url": "https://github.com/GabrielleMi/dev-vault/pull/120/commits/1820bbe74a2a19bd58f0bdc5908e7941d0c26246"
        },
        "date": 1798574693745,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "getEntry()",
            "value": 31878.542562,
            "unit": "ms"
          },
          {
            "name": "search() - Dataset 1 (100 items)",
            "value": 13734.024906999999,
            "unit": "ms"
          },
          {
            "name": "search() - Dataset 2 (10000 items)",
            "value": 13561.648835999998,
            "unit": "ms"
          },
          {
            "name": "sort() - Dataset 1 (100 items)",
            "value": 12012.218781,
            "unit": "ms"
          },
          {
            "name": "sort() - Dataset 2 (10000 items)",
            "value": 11874.199056,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "committer": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "id": "ad26c0570dc08bdb3e7dff18e933dd1aedfc11dd",
          "message": "chore(deps): replace browser-sync with vite and patch transitive vuln…",
          "timestamp": "2026-08-22T19:09:53Z",
          "url": "https://github.com/GabrielleMi/dev-vault/pull/121/commits/ad26c0570dc08bdb3e7dff18e933dd1aedfc11dd"
        },
        "date": 1798577744710,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "getEntry()",
            "value": 31383.207209,
            "unit": "ms"
          },
          {
            "name": "search() - Dataset 1 (100 items)",
            "value": 13764.270110000001,
            "unit": "ms"
          },
          {
            "name": "search() - Dataset 2 (10000 items)",
            "value": 13543.898017,
            "unit": "ms"
          },
          {
            "name": "sort() - Dataset 1 (100 items)",
            "value": 12018.358788,
            "unit": "ms"
          },
          {
            "name": "sort() - Dataset 2 (10000 items)",
            "value": 11838.293597,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "committer": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "id": "2f371fa8efb8d7f1ec45aa0c8ba49fafd69dedf0",
          "message": "chore(deps): replace browser-sync with vite & patch transitive vulnerabilities",
          "timestamp": "2026-08-22T19:09:53Z",
          "url": "https://github.com/GabrielleMi/dev-vault/pull/121/commits/2f371fa8efb8d7f1ec45aa0c8ba49fafd69dedf0"
        },
        "date": 1798578501477,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "getEntry()",
            "value": 31404.292534,
            "unit": "ms"
          },
          {
            "name": "search() - Dataset 1 (100 items)",
            "value": 13766.665857,
            "unit": "ms"
          },
          {
            "name": "search() - Dataset 2 (10000 items)",
            "value": 13536.9805,
            "unit": "ms"
          },
          {
            "name": "sort() - Dataset 1 (100 items)",
            "value": 12002.028236,
            "unit": "ms"
          },
          {
            "name": "sort() - Dataset 2 (10000 items)",
            "value": 11809.879878,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "committer": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "id": "04ab70997e24af804a32793e0d417aafbfc8f7c6",
          "message": "chore(deps): replace browser-sync with vite & patch transitive vulnerabilities",
          "timestamp": "2026-08-22T19:09:53Z",
          "url": "https://github.com/GabrielleMi/dev-vault/pull/121/commits/04ab70997e24af804a32793e0d417aafbfc8f7c6"
        },
        "date": 1798578837240,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "getEntry()",
            "value": 31403.887439,
            "unit": "ms"
          },
          {
            "name": "search() - Dataset 1 (100 items)",
            "value": 13771.700537,
            "unit": "ms"
          },
          {
            "name": "search() - Dataset 2 (10000 items)",
            "value": 13544.545632,
            "unit": "ms"
          },
          {
            "name": "sort() - Dataset 1 (100 items)",
            "value": 12008.065209,
            "unit": "ms"
          },
          {
            "name": "sort() - Dataset 2 (10000 items)",
            "value": 11827.743964000001,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "committer": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "id": "a1671062269c283d137aa7041ef388e6ed6a7252",
          "message": "Version Packages",
          "timestamp": "2026-08-22T19:09:53Z",
          "url": "https://github.com/GabrielleMi/dev-vault/pull/120/commits/a1671062269c283d137aa7041ef388e6ed6a7252"
        },
        "date": 1798579082978,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "getEntry()",
            "value": 31398.776734000003,
            "unit": "ms"
          },
          {
            "name": "search() - Dataset 1 (100 items)",
            "value": 13771.566092000001,
            "unit": "ms"
          },
          {
            "name": "search() - Dataset 2 (10000 items)",
            "value": 13546.605167,
            "unit": "ms"
          },
          {
            "name": "sort() - Dataset 1 (100 items)",
            "value": 12016.521207,
            "unit": "ms"
          },
          {
            "name": "sort() - Dataset 2 (10000 items)",
            "value": 11819.757796,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "committer": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "id": "e1751ca10a9ffb8991ec77401189ccc22c200525",
          "message": "feat(core): add convertTime utility function",
          "timestamp": "2026-08-22T19:09:53Z",
          "url": "https://github.com/GabrielleMi/dev-vault/pull/122/commits/e1751ca10a9ffb8991ec77401189ccc22c200525"
        },
        "date": 1798579683400,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "getEntry()",
            "value": 31246.644268,
            "unit": "ms"
          },
          {
            "name": "search() - Dataset 1 (100 items)",
            "value": 13739.354754999998,
            "unit": "ms"
          },
          {
            "name": "search() - Dataset 2 (10000 items)",
            "value": 13556.438549999999,
            "unit": "ms"
          },
          {
            "name": "sort() - Dataset 1 (100 items)",
            "value": 11984.431528000001,
            "unit": "ms"
          },
          {
            "name": "sort() - Dataset 2 (10000 items)",
            "value": 11856.129148000002,
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "committer": {
            "name": "GabrielleMi",
            "username": "GabrielleMi"
          },
          "id": "447dff654a1c2bff19dd90c9c96ceff6176f7797",
          "message": "Version Packages",
          "timestamp": "2026-08-22T19:09:53Z",
          "url": "https://github.com/GabrielleMi/dev-vault/pull/120/commits/447dff654a1c2bff19dd90c9c96ceff6176f7797"
        },
        "date": 1798579975321,
        "tool": "customBiggerIsBetter",
        "benches": [
          {
            "name": "getEntry()",
            "value": 31149.420860000002,
            "unit": "ms"
          },
          {
            "name": "search() - Dataset 1 (100 items)",
            "value": 13766.424199,
            "unit": "ms"
          },
          {
            "name": "search() - Dataset 2 (10000 items)",
            "value": 13532.962011,
            "unit": "ms"
          },
          {
            "name": "sort() - Dataset 1 (100 items)",
            "value": 12016.312189,
            "unit": "ms"
          },
          {
            "name": "sort() - Dataset 2 (10000 items)",
            "value": 11817.903441,
            "unit": "ms"
          }
        ]
      }
    ]
  }
}