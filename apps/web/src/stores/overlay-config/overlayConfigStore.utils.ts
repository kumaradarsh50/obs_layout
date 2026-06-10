import type { OverlayUser } from '../../types/api.types';
import type {
  OverlayConfigFieldValue,
} from '../../types/overlay.types';

type JsonObject = Record<string, unknown>;

export const DEFAULT_ADMIN_USER: OverlayUser = {
  email: 'admin@missevil.local',
  id: 'admin',
  name: 'MissEVIL Admin',
  role: 'admin',
};

export function cloneConfig<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

function isRecord(value: unknown): value is JsonObject {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
}

export function setDeepValue(
  target: JsonObject,
  fieldPath: string,
  value: OverlayConfigFieldValue,
) {
  const parts = fieldPath.split('.').filter(Boolean);
  let cursor = target;

  for (const part of parts.slice(0, -1)) {
    const nextValue = cursor[part];

    if (!isRecord(nextValue)) {
      cursor[part] = {};
    }

    cursor = cursor[part] as JsonObject;
  }

  const finalPart = parts[parts.length - 1];

  if (finalPart) {
    cursor[finalPart] = value;
  }
}
