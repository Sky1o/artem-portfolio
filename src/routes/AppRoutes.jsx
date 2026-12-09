import { useLayoutEffect } from 'react';
import { Routes, Route, useLocation, useNavigationType } from 'react-router-dom';
import PortfolioPage from '../pages/PortfolioPage';
import DarbaiPage from '../pages/DarbaiPage';
import ProjectPage from '../pages/ProjectPage';
import SusisiekimePage from '../pages/SusisiekimePage';
import ApiePage from '../pages/ApiePage';

function AppRoutes() {
  const { pathname } = useLocation();
  const navigationType = useNavigationType();

  useLayoutEffect(() => {
    if (navigationType !== 'POP') {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [pathname, navigationType]);

  return (
    <Routes>
      <Route path="/" element={<PortfolioPage />} />
      <Route path="/darbai" element={<DarbaiPage />} />
      <Route path="/darbai/:slug" element={<ProjectPage />} />
      <Route path="/susisiekime" element={<SusisiekimePage />} />
      <Route path="/apie" element={<ApiePage />} />
    </Routes>
  );
}

export default AppRoutes;
