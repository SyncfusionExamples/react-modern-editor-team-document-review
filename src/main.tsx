import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { registerLicense } from '@syncfusion/ej2-base';
import App from './App';

const licenseKey: string | undefined = import.meta.env.VITE_SYNCFUSION_LICENSE;
if (licenseKey) {
  registerLicense(licenseKey);
}

createRoot(document.getElementById('root') as HTMLElement).render(
  <StrictMode>
    <App />
  </StrictMode>
);
