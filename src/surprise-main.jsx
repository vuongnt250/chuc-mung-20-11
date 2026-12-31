import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import SurpriseExperience from './components/SurpriseExperience';
import { getRootBase } from './utils/assetPath';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <SurpriseExperience
      onEnterMainSite={() => {
        window.location.href = getRootBase();
      }}
    />
  </StrictMode>
);
