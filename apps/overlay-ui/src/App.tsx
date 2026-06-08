import { lazy, Suspense } from 'react';
import { ROUTES } from './config/routes';

const StartingScreen = lazy(() =>
  import('./screens/starting').then((module) => ({
    default: module.StartingScreen,
  })),
);
const LiveScreen = lazy(() =>
  import('./screens/live').then((module) => ({ default: module.LiveScreen })),
);
const BrbScreen = lazy(() =>
  import('./screens/brb').then((module) => ({ default: module.BrbScreen })),
);
const EndingScreen = lazy(() =>
  import('./screens/ending').then((module) => ({
    default: module.EndingScreen,
  })),
);
const ControlScreen = lazy(() =>
  import('./screens/control').then((module) => ({
    default: module.ControlScreen,
  })),
);

function getScreenForPath(pathname: string) {
  switch (pathname) {
    case ROUTES.LIVE:
      return <LiveScreen />;
    case ROUTES.BRB:
      return <BrbScreen />;
    case ROUTES.ENDING:
      return <EndingScreen />;
    case ROUTES.CONTROL:
      return <ControlScreen />;
    case ROUTES.STARTING:
    case '/':
    default:
      return <StartingScreen />;
  }
}

function App() {
  return (
    <Suspense fallback={null}>{getScreenForPath(window.location.pathname)}</Suspense>
  );
}

export default App;
