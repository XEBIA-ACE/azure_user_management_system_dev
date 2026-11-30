import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

const SRC_DIR = fileURLToPath(new URL('.', import.meta.url));

function sourceFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((entry) => {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) return entry === 'test' ? [] : sourceFiles(full);
    return /\.(ts|tsx)$/.test(entry) && !/\.test\.(ts|tsx)$/.test(entry) ? [full] : [];
  });
}

// Security obligation: no hardcoded secrets, credentials, or endpoints.
describe('no hardcoded endpoints or secrets in application source', () => {
  const files = sourceFiles(SRC_DIR);

  it('finds application source files to scan', () => {
    expect(files.length).toBeGreaterThan(0);
  });

  it.each([
    ['URLs', /\b(?:https?|wss?):\/\//i],
    ['secret-like assignments', /\b(?:api[_-]?key|secret|password|token)\s*[:=]\s*['"][^'"]+['"]/i],
  ])('contains no hardcoded %s', (_label, pattern) => {
    const offenders = files.filter((file) => pattern.test(readFileSync(file, 'utf8')));
    expect(offenders).toEqual([]);
  });
});
