/**
 * AC-1 (SCAFFOLD-frontend-app): Scaffold the User Management System frontend.
 * Quality obligation: the app starts and renders its page/route shell using only
 * environment-based configuration. Security obligation: no hardcoded secrets/endpoints.
 */
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { ConfigProvider } from '../src/config/ConfigContext';
import { ConfigError, loadConfig, type AppConfig } from '../src/config/env';
import { AppRoutes } from '../src/routes/AppRoutes';
import { colors, tokens } from '../src/theme/tokens';

// Test-only fixture values (not used by the application at runtime).
const testEnv = {
  VITE_APP_NAME: 'UMS Test',
  VITE_API_BASE_URL: 'https://api.test.invalid/',
};

function renderAt(path: string, config: AppConfig = loadConfig(testEnv)) {
  return render(
    <ConfigProvider config={config}>
      <MemoryRouter initialEntries={[path]}>
        <AppRoutes />
      </MemoryRouter>
    </ConfigProvider>,
  );
}

describe('AC-1: environment-based configuration', () => {
  it('loads config from env vars only', () => {
    expect(loadConfig(testEnv)).toEqual({
      appName: 'UMS Test',
      apiBaseUrl: 'https://api.test.invalid',
    });
  });

  it('fails with no defaults when required variables are missing', () => {
    expect(() => loadConfig({})).toThrow(ConfigError);
    try {
      loadConfig({ VITE_APP_NAME: '  ' });
    } catch (e) {
      expect((e as ConfigError).missing).toEqual(['VITE_APP_NAME', 'VITE_API_BASE_URL']);
    }
  });

  it('rejects a non-http(s) API base URL', () => {
    expect(() => loadConfig({ ...testEnv, VITE_API_BASE_URL: 'not a url' })).toThrow(
      /invalid: VITE_API_BASE_URL/,
    );
  });

  it('application source contains no hardcoded endpoints', () => {
    const sources = import.meta.glob('../src/**/*.{ts,tsx}', {
      query: '?raw',
      import: 'default',
      eager: true,
    }) as Record<string, string>;
    expect(Object.keys(sources).length).toBeGreaterThan(0);
    for (const [file, content] of Object.entries(sources)) {
      expect(content, file).not.toMatch(/https?:\/\//);
    }
  });
});

describe('AC-1: page/route shell renders', () => {
  it('renders the Landing Screen with app name from config and primary navigation', () => {
    renderAt('/');
    expect(screen.getByRole('heading', { name: 'Welcome to UMS Test' })).toBeInTheDocument();
    const nav = screen.getByRole('navigation', { name: 'Primary' });
    const labels = Array.from(nav.querySelectorAll('a')).map((a) => a.textContent);
    expect(labels).toEqual(['Dashboard', 'Account', 'Help']);
  });

  it.each([
    ['/register', 'Create your account'],
    ['/verify-otp', 'Verify your account'],
    ['/login', 'Log in'],
    ['/dashboard', 'Dashboard'],
    ['/account/delete', 'Delete your account?'],
    ['/does-not-exist', 'Something went wrong'],
  ])('renders the screen at %s', (path, heading) => {
    renderAt(path);
    expect(screen.getByRole('heading', { level: 2, name: heading })).toBeInTheDocument();
  });

  it('walks the User Registration Flow: Landing -> Registration -> OTP -> Login', async () => {
    const user = userEvent.setup();
    renderAt('/');
    await user.click(screen.getByRole('button', { name: 'Register' }));
    await user.type(screen.getByLabelText('Email'), 'a@b.co');
    await user.type(screen.getByLabelText('Password'), 'pw');
    await user.click(screen.getByRole('button', { name: 'Register' }));
    expect(screen.getByRole('heading', { name: 'Verify your account' })).toBeInTheDocument();
    expect(screen.getByText('a@b.co')).toBeInTheDocument();
    await user.type(screen.getByLabelText('One-time passcode'), '123456');
    await user.click(screen.getByRole('button', { name: 'Verify' }));
    expect(screen.getByRole('heading', { level: 2, name: 'Log in' })).toBeInTheDocument();
  });

  it('walks the User Login Flow: Login -> Dashboard', async () => {
    const user = userEvent.setup();
    renderAt('/login');
    await user.type(screen.getByLabelText('Email'), 'a@b.co');
    await user.type(screen.getByLabelText('Password'), 'pw');
    await user.click(screen.getByRole('button', { name: 'Log in' }));
    expect(screen.getByRole('heading', { level: 2, name: 'Dashboard' })).toBeInTheDocument();
  });
});

describe('AC-1: design system', () => {
  it('uses exactly the approved colors and tokens', () => {
    expect(colors).toEqual({
      primary: '#0057D9',
      secondary: '#A9A9A9',
      accent: '#28A745',
      background: '#F5F5F5',
      text: '#333333',
      errorRed: '#E63946',
    });
    expect(tokens['color.primary.500']).toBe('#0057D9');
    expect(tokens['color.error']).toBe('#E63946');
  });
});
