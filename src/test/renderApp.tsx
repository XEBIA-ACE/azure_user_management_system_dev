import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { App } from '../App';
import { ConfigProvider } from '../config/ConfigContext';
import { loadConfig } from '../config/env';

export const TEST_ENV = {
  VITE_APP_NAME: 'UMS Test',
  VITE_API_BASE_URL: 'https://api.test.invalid',
};

export function renderApp(initialPath = '/') {
  const config = loadConfig(TEST_ENV);
  return render(
    <ConfigProvider config={config}>
      <MemoryRouter initialEntries={[initialPath]}>
        <App />
      </MemoryRouter>
    </ConfigProvider>,
  );
}
