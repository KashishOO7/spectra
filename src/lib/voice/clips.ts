/// <reference types="vite/client" />
import manifest from './clips.json';

export interface Clip {
  text: string;
  file: string;
  seconds: number;
  heard?: string;
  wer?: number;
}
export interface Manifest {
  voice: string;
  lines: Clip[];
}

const byText = new Map(manifest.lines.map(line => [line.text, line.file] as [string, string]));

export function clipFor(text: string): string | null {
  const file = byText.get(text);
  return file ? `/voice/iris/${file}` : null;
}
