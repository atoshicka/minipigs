import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { setSystemMuted } from './utils/sound.ts';
import App from './App.tsx';

import "./styles/fonts.css";

document.addEventListener("contextmenu", (e) => e.preventDefault());
document.addEventListener('visibilitychange', () => {
  setSystemMuted(document.hidden);
})

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
