import { BrowserRouter } from 'react-router-dom';
import { ConfigProvider } from './config/ConfigContext';
import type { AppConfig } from './config/env';
import { AppRoutes } from './routes/AppRoutes';

export function App({ config }: { config: AppConfig }) {
  return (
    <ConfigProvider config={config}>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </ConfigProvider>
  );
}
