import '@fontsource/fredoka/600.css';
import '@fontsource/special-elite/400.css';
import { createRoot } from 'react-dom/client';
import { isOutput } from './state/store';
import './styles.css';
import { SimulationPanel } from './ui/SimulationPanel';
import { Stage } from './ui/Stage';

createRoot(document.getElementById('root')!).render(
  <main className={isOutput ? 'output' : 'control'}>
    <Stage />
    {!isOutput && <SimulationPanel />}
  </main>,
);
