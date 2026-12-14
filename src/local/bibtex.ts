import { access, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import type { BibEngine, RawPassLog } from '../types.js';
import { spawnProcess } from './compiler.js';

interface RunBibliographyOptions {
  bibEngine: BibEngine;
  tmpDir: string;
  passNumber: number;
  timeout: number;
  signal?: AbortSignal | undefined;
}

export function runBibliography(
  opts: RunBibliographyOptions & { bibEngine: Exclude<BibEngine, 'none'> },
): Promise<RawPassLog>;
export function runBibliography(opts: RunBibliographyOptions): Promise<RawPassLog | null>;
export async function runBibliography(opts: RunBibliographyOptions): Promise<RawPassLog | null> {
  const { bibEngine, tmpDir, passNumber, timeout, signal } = opts;

  if (bibEngine === 'none') return null;

  const engine = bibEngine; // 'bibtex' | 'biber'

  // bibtex takes the .aux basename (no extension, no path for bibtex; full path for biber)
  const args =
    bibEngine === 'bibtex'
      ? ['main']
      : ['--input-directory', tmpDir, '--output-directory', tmpDir, 'main'];

  const { stdout, stderr, exitCode, timedOut } = await spawnProcess(
    engine,
    args,
    tmpDir,
    timeout,
    undefined,
    signal,
  );

  // Read the .blg log file
  let logContent = '';
  try {
    logContent = await readFile(join(tmpDir, 'main.blg'), 'utf-8');
  } catch {
    logContent = stdout;
  }

  return { passNumber, engine, stdout, stderr, log: logContent, exitCode, timedOut };
}

/**
 * Returns true if the first LaTeX pass signals that bibliography compilation
 * is needed. The signal differs by engine: the bibtex workflow writes
 * `\citation{}`/`\bibdata{}` into main.aux, while biblatex+biber requests a
 * biber run by writing a control file (main.bcf) instead — it never emits
 * `\bibdata`, so the aux check alone would silently skip biber.
 */
export async function detectBibliography(tmpDir: string, bibEngine: BibEngine): Promise<boolean> {
  if (bibEngine === 'biber') {
    try {
      await access(join(tmpDir, 'main.bcf'));
      return true;
    } catch {
      return false;
    }
  }
  try {
    const aux = await readFile(join(tmpDir, 'main.aux'), 'utf-8');
    return /\\citation\{/.test(aux) && /\\bibdata\{/.test(aux);
  } catch {
    return false;
  }
}
