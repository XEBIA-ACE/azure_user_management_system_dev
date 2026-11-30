import { fireEvent, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { renderApp } from './test/renderApp';

// AC-1: The scaffolded app renders its page/route shell using only
// environment-based configuration.
describe('AC-1: app route shell', () => {
  it('renders the Landing Screen at / with the env-configured app name', () => {
    renderApp('/');
    expect(screen.getByRole('heading', { level: 1, name: 'Welcome to UMS Test' })).toBeVisible();
    expect(screen.getByRole('link', { name: 'UMS Test' })).toBeVisible();
  });

  it.each([
    ['/register', 'Create your account'],
    ['/verify-otp', 'Verify your account'],
    ['/login', 'Log in'],
    ['/dashboard', 'Dashboard'],
    ['/account/delete', 'Delete your account'],
  ])('renders the screen at %s', (path, heading) => {
    renderApp(path);
    expect(screen.getByRole('heading', { level: 1, name: heading })).toBeVisible();
  });

  it('redirects unknown routes to the Landing Screen', () => {
    renderApp('/does-not-exist');
    expect(screen.getByRole('heading', { level: 1, name: /Welcome/ })).toBeVisible();
  });

  it('navigates from Landing to Registration and Login', () => {
    renderApp('/');
    fireEvent.click(screen.getByRole('button', { name: 'Register' }));
    expect(screen.getByRole('heading', { level: 1, name: 'Create your account' })).toBeVisible();

    fireEvent.click(screen.getByRole('link', { name: 'Log in' }));
    expect(screen.getByRole('heading', { level: 1, name: 'Log in' })).toBeVisible();
  });

  it('shows the primary navigation (Dashboard, Account Deletion) on signed-in screens', () => {
    renderApp('/dashboard');
    const nav = screen.getByRole('navigation', { name: 'Primary' });
    expect(nav).toHaveTextContent('Dashboard');
    expect(nav).toHaveTextContent('Account Deletion');

    fireEvent.click(screen.getByRole('link', { name: 'Account Deletion' }));
    expect(screen.getByRole('heading', { level: 1, name: 'Delete your account' })).toBeVisible();
  });

  it('does not show the primary navigation on public screens', () => {
    renderApp('/login');
    expect(screen.queryByRole('navigation', { name: 'Primary' })).not.toBeInTheDocument();
  });
});
