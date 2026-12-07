
export const WHO_SLUG = {
  'who-me': 'me',
  'who-child': 'child',
  'who-parent': 'parent',
  'who-other': 'other'
} as const;
export type WhoKey = keyof typeof WHO_SLUG;
export const WHO_KEYS = Object.keys(WHO_SLUG) as WhoKey[];

export const DEVICE_SLUG = {
  'device-phone': 'phone',
  'device-computer': 'computer',
  'device-tablet': 'tablet'
} as const;
export type DeviceKey = keyof typeof DEVICE_SLUG;
export const DEVICE_KEYS = Object.keys(DEVICE_SLUG) as DeviceKey[];
