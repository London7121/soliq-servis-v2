import { StrictMode, Suspense } from 'react';
import { createRoot } from 'react-dom/client';
import { RouterProvider } from 'react-router/dom';
import '@/i18n';
import '@/styles/index.css';
import { AppProviders } from '@/app/providers/AppProviders';
import { router } from '@/app/router';
import { FullScreenLoader } from '@/components/ui/FullScreenLoader';
import { registerServiceWorker } from '@/lib/pwa';
import { installTilt } from '@/lib/tilt';

registerServiceWorker();
installTilt();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AppProviders>
      {/* Tarjimalar yuklanguncha logotipli loader ko'rsatiladi */}
      <Suspense fallback={<FullScreenLoader />}>
        <RouterProvider router={router} />
      </Suspense>
    </AppProviders>
  </StrictMode>,
);
