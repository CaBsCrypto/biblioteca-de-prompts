import {lazy, StrictMode, Suspense} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import './biblioteca-shell.css';
import { AppStoreProvider } from "./store/appStore";
import { publicSitePage } from './router/publicSiteRoutes';

const ChatGptLanding = lazy(() => import('./components/chatgpt/ChatGptLanding'));
const isChatGptGuide = publicSitePage(window.location.pathname) === 'chatgpt';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {isChatGptGuide ? (
      <Suspense fallback={<p role="status" className="p-6">Cargando la guía de Biblioteca…</p>}>
        <ChatGptLanding />
      </Suspense>
    ) : (
      <AppStoreProvider>
        <App />
      </AppStoreProvider>
    )}
  </StrictMode>,
);
