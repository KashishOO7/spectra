import note from '#spectra-wiki/page/do';
import step from '#spectra-wiki/page/step';
import { text, fill } from '$lib/wiki/page.js';

export function deviceWord(device: string): string {
  switch (device) {
    case 'phone': return text(note, 'device-phone');
    case 'computer': return text(note, 'device-computer');
    case 'tablet': return text(note, 'device-tablet');
    default: return device;
  }
}

export function jobHeadline(who: string, device: string): string {
  const word = deviceWord(device);
  switch (who) {
    case 'me': return fill(note, 'title-me', { device: word });
    case 'child': return fill(note, 'title-child', { device: word });
    case 'parent': return fill(note, 'title-parent', { device: word });
    case 'other': return fill(note, 'title-other', { device: word });
    default: return word;
  }
}

export const pageTitle = (headline: string): string => fill(note, 'title', { job: headline });

export const words = {
  stepCount: (n: number, total: number) => fill(note, 'step-count', { n, total }),
  actionsCount: (done: number, total: number) => fill(note, 'actions-count', { done, total }),
  finishDone: (done: number, total: number) => fill(note, 'finish-done', { done, total }),
  finishSkipped: (n: number) => fill(note, 'finish-skipped', { n }),
  description: text(note, 'description'),
  descriptionJob: (headline: string) => fill(note, 'description-job', { job: headline }),
  actionsHeading: text(note, 'actions-heading'),
  more: text(note, 'more'),
  actHow: text(note, 'act-how'),
  where: text(step, 'where-to-find'),
  doneNext: text(note, 'done-next'),
  skip: text(note, 'skip'),
  stampsLabel: text(note, 'stamps-label'),
  finishHeading: text(note, 'finish-heading'),
  backTo: text(note, 'back-to'),
  back: text(note, 'back'),
  again: text(note, 'again'),
  playbook: text(note, 'playbook')
};
