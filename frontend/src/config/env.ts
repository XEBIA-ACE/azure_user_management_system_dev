/**
 * Environment-based configuration loading (SCAFFOLD-frontend-app security obligation:
 * no hardcoded secrets, credentials, or endpoints).
 *
 * All values come from VITE_-prefixed environment variables (see .env.example).
 * There are intentionally no fallback/default endpoints.
 */

export interface AppConfig {
  appName: string;
  apiBaseUrl: string;
}

export type EnvSource = Record<string, string | boolean | undefined>;

export class ConfigError extends Error {
  readonly missing: string[];
  readonly invalid: string[];

  constructor(missing: string[], invalid: string[]) {
    const parts: string[] = [];
    if (missing.length) parts.push(`missing: ${missing.join(', ')}`);
    if (invalid.length) parts.push(`invalid: ${invalid.join(', ')}`);
    super(`Invalid environment configuration (${parts.join('; ')})`);
    this.name = 'ConfigError';
    this.missing = missing;
    this.invalid = invalid;
  }
}

function readString(env: EnvSource, key: string): string | undefined {
  const value = env[key];
  if (typeof value !== 'string') return undefined;
  const trimmed = value.trim();
  return trimmed === '' ? undefined : trimmed;
}

function isHttpUrl(value: string): boolean {
  try {
    const url = new URL(value);
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch {
    return false;
  }
}

/** Pure loader: validates and maps a raw env record to AppConfig, or throws ConfigError. */
export function loadConfig(env: EnvSource): AppConfig {
  const missing: string[] = [];
  const invalid: string[] = [];

  const appName = readString(env, 'VITE_APP_NAME');
  if (!appName) missing.push('VITE_APP_NAME');

  const apiBaseUrl = readString(env, 'VITE_API_BASE_URL');
  if (!apiBaseUrl) missing.push('VITE_API_BASE_URL');
  else if (!isHttpUrl(apiBaseUrl)) invalid.push('VITE_API_BASE_URL');

  if (missing.length || invalid.length) throw new ConfigError(missing, invalid);

  return {
    appName: appName as string,
    apiBaseUrl: (apiBaseUrl as string).replace(/\/+$/, ''),
  };
}
