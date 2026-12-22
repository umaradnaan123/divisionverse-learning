import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { ProgressProvider } from './context/ProgressContext';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { LearnPage } from './pages/LearnPage';
import { TricksPage } from './pages/TricksPage';
import { TablesPage } from './pages/TablesPage';
import { LongDivisionPage } from './pages/LongDivisionPage';
import { PlaygroundPage } from './pages/PlaygroundPage';
import { PracticePage } from './pages/PracticePage';
import { DailyChallengePage } from './pages/DailyChallengePage';
import { DashboardPage } from './pages/DashboardPage';
import { AboutPage } from './pages/AboutPage';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ProgressProvider>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <Layout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/learn" element={<LearnPage />} />
            <Route path="/tricks" element={<TricksPage />} />
            <Route path="/tables" element={<TablesPage />} />
            <Route path="/long-division" element={<LongDivisionPage />} />
            <Route path="/playground" element={<PlaygroundPage />} />
            <Route path="/practice" element={<PracticePage />} />
            <Route path="/daily-challenge" element={<DailyChallengePage />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/about" element={<AboutPage />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </ProgressProvider>
    </MotionConfig>
  );
}

export default App;
