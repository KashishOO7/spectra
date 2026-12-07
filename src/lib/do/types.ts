import type { Scene } from '$lib/comic/scene.js';

export interface DoGuide {
  id: string;
  title: string;
  url: string;
  context?: string;
}

export interface DoStep {
  id: string;
  title: string;
  description: string;
  version: string;
  category: string;
  sensitive: boolean;
  how: Record<string, string>;
  why: string;
  guides: DoGuide[];
  scene: Scene | null;
}
