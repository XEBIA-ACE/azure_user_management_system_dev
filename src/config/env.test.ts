import { describe, expect, it } from 'vitest';
import { ConfigError, loadConfig } from './env';

describe('loadConfig', () => {
  it('reads configuration from the provided environment', () => {
    const config = loadConfig({
      VITE_APP_NAME: 'My UMS',
      VITE_API_BASE_URL: 'https://api.example.test/',
    });
    expect(config).toEqual({ appName: 'My UMS', apiBaseUrl: 'https://api.example.test' });
  });

  it('defaults the app name when not set', () => {
    const config = loadConfig({ VITE_API_BASE_URL: 'https://api.example.test' });
    expect(config.appName).toBe('User Management System');
  });

  it('throws ConfigError when the API base URL is missing', () => {
    expect(() => loadConfig({})).toThrow(ConfigError);
    expect(() => loadConfig({ VITE_API_BASE_URL: '   ' })).toThrow(/VITE_API_BASE_URL is required/);
  });

  it('throws ConfigError when the API base URL is not an http(s) URL', () => {
    expect(() => loadConfig({ VITE_API_BASE_URL: 'not-a-url' })).toThrow(/absolute http\(s\) URL/);
    expect(() => loadConfig({ VITE_API_BASE_URL: 'ftp://example.test' })).toThrow(ConfigError);
  });

  it('returns an immutable config', () => {
    const config = loadConfig({ VITE_API_BASE_URL: 'https://api.example.test' });
    expect(Object.isFrozen(config)).toBe(true);
  });
});
