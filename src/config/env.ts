/**
 * Environment-based configuration loading.
 *
 * All runtime configuration comes from environment variables (Vite exposes
 * `VITE_*` variables via `import.meta.env`). Nothing here may hardcode secrets,
 * credentials, or service endpoints.
 */

export interface AppConfig {
  /** Display name of the application. */
  appName: string;
  /** Base URL of the User Management System backend API. */
  apiBaseUrl: string;
}

export type EnvSource = Record<string, string | boolean | undefined>;

export class ConfigError extends Error {
  constructor(public readonly problems: string[]) {
    super(`Invalid application configuration:\n- ${problems.join('\n- ')}`);
    this.name = 'ConfigError';
  }
}

const DEFAULT_APP_NAME = 'User Management System';

function readString(env: EnvSource, key: string): string | undefined {
  const value = env[key];
  if (typeof value !== 'string') return undefined;
  const trimmed = value.trim();
  return trimmed === '' ? undefined : trimmed;
}

function isValidUrl(value: string): boolean {
  try {
    const url = new URL(value);
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch {
    return false;
  }
}

/**
 * Builds and validates the app configuration from an environment source.
 * Throws {@link ConfigError} listing every problem found.
 */
export function loadConfig(env: EnvSource = import.meta.env): AppConfig {
  const problems: string[] = [];

  const apiBaseUrl = readString(env, 'VITE_API_BASE_URL');
  if (!apiBaseUrl) {
    problems.push('VITE_API_BASE_URL is required (see .env.example).');
  } else if (!isValidUrl(apiBaseUrl)) {
    problems.push('VITE_API_BASE_URL must be an absolute http(s) URL.');
  }

  if (problems.length > 0) {
    throw new ConfigError(problems);
  }

  return Object.freeze({
    appName: readString(env, 'VITE_APP_NAME') ?? DEFAULT_APP_NAME,
    apiBaseUrl: apiBaseUrl!.replace(/\/+$/, ''),
  });
}
