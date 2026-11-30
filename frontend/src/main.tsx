import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import './theme/global.css';
import { App } from './App';
import { ConfigError, loadConfig } from './config/env';
import { ErrorScreen } from './screens/ErrorScreen';

const container = document.getElementById('root');
if (!container) throw new Error('Root element #root not found');
const root = createRoot(container);

try {
  const config = loadConfig(import.meta.env);
  root.render(
    <StrictMode>
      <App config={config} />
    </StrictMode>,
  );
} catch (error) {
  if (!(error instanceof ConfigError)) throw error;
  root.render(
    <StrictMode>
      <main className="app-main">
        <ErrorScreen title="Configuration error" message={error.message} />
      </main>
    </StrictMode>,
  );
}
