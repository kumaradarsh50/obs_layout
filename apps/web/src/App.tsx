import { Navigate, Route, Routes, useParams } from 'react-router-dom';
import { ControlScreen } from './screens/ControlScreen';
import { StartingScreen } from './screens/StartingScreen';
import { LiveScreen } from './screens/LiveScreen';
import { BrbScreen } from './screens/BrbScreen';
import { BillingScreen } from './screens/BillingScreen';
import { EndingScreen } from './screens/EndingScreen';
import { PreviewScreen } from './screens/PreviewScreen';
import { PublicOverlayScreen } from './screens/PublicOverlayScreen';
import { OverlayConfigProvider } from './stores/overlayConfigStore';

function PublicOverlayRootRedirect() {
  const { slug } = useParams();
  return <Navigate replace to={`/overlay/${slug ?? 'miss-evil-live'}/starting`} />;
}

export default function App() {
  return (
    <OverlayConfigProvider>
      <Routes>
        <Route element={<ControlScreen />} path="/control" />
        <Route element={<LiveScreen />} path="/live" />
        <Route element={<BrbScreen />} path="/brb" />
        <Route element={<BillingScreen />} path="/billing" />
        <Route element={<EndingScreen />} path="/ending" />
        <Route element={<StartingScreen />} path="/starting" />
        <Route element={<PreviewScreen />} path="/preview/:screenId" />
        <Route element={<PublicOverlayScreen />} path="/overlay/:slug/:screenId" />
        <Route element={<PublicOverlayRootRedirect />} path="/overlay/:slug" />
        <Route element={<Navigate replace to="/starting" />} path="*" />
      </Routes>
    </OverlayConfigProvider>
  );
}
