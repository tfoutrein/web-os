import { useEffect, useRef } from 'react';
import { Desktop } from './components/Desktop/Desktop';
import { useOSStore } from './store';
import { applicationRegistry } from './applications/registry';

function App() {
  const registerApplication = useOSStore((state) => state.registerApplication);
  const hasRegistered = useRef(false);

  // Register all applications once on mount
  useEffect(() => {
    if (hasRegistered.current) return;
    hasRegistered.current = true;

    applicationRegistry.forEach((app) => {
      registerApplication(app);
    });
  }, [registerApplication]);

  return <Desktop />;
}

export default App;
