import { OverlayConfigProvider } from '../stores/overlay-config';
import { AppRouter } from './router';

export default function App() {
  return (
    <OverlayConfigProvider>
      <AppRouter />
    </OverlayConfigProvider>
  );
}
