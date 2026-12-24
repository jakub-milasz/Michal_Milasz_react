import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Gospodarcze from './pages/Gospodarcze';
import Ofe from './pages/Ofe';
import Bankowe from './pages/Bankowe';
import OMnie from './pages/OMnie';
import Cywilne from './pages/Cywilne';
import Spadek from './pages/Spadek';
import Przesyl from './pages/Przesyl';
import PrivacyPolicy from './pages/PrivacyPolicy';
import NotFound from './pages/NotFound';
import { runOrphanFixer } from './utils/orphanFixer';

// Re-applies Polish typography fixes after every page change.
function OrphanFixer() {
  const { pathname } = useLocation();

  useEffect(() => {
    runOrphanFixer();
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <OrphanFixer />
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="/gospodarcze" element={<Gospodarcze />} />
          <Route path="/ofe" element={<Ofe />} />
          <Route path="/bankowe" element={<Bankowe />} />
          <Route path="/o-mnie" element={<OMnie />} />
          <Route path="/cywilne" element={<Cywilne />} />
          <Route path="/spadek" element={<Spadek />} />
          <Route path="/przesyl" element={<Przesyl />} />
          <Route path="*" element={<NotFound />} />
        </Route>
        <Route path="/home" element={<Navigate to="/" replace />} />
        <Route path="/polityka-prywatnosci" element={<PrivacyPolicy />} />
      </Routes>
    </BrowserRouter>
  );
}
