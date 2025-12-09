
import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import OracleWidget from './components/OracleWidget';
import { AuthProvider } from './context/AuthContext';
import { GameProvider } from './context/GameContext'; // NEW

// Pages
import Home from './pages/Home';
import TecnoArquivo from './pages/TecnoArquivo';
import ValeSoproAntigo from './pages/ValeSoproAntigo';
import IntervaloCrepuscular from './pages/IntervaloCrepuscular';
import Bestiario from './pages/Bestiario';
import LabirintoSintilhar from './pages/LabirintoSintilhar';
import LoginPage from './pages/LoginPage';
import ProfilePage from './pages/ProfilePage';
import QuestsPage from './pages/QuestsPage';
import SecretSanctuary from './pages/SecretSanctuary'; // NEW
import GenAITest from './pages/GenAITest';
import Forum from './pages/Forum';

const App: React.FC = () => {
  return (
    <Router>
      <AuthProvider>
        <GameProvider>
          <Layout>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/perfil" element={<ProfilePage />} />
              <Route path="/tecnoarquivo" element={<TecnoArquivo />} />
              <Route path="/vale-sopro" element={<ValeSoproAntigo />} />
              <Route path="/crepusculo" element={<IntervaloCrepuscular />} />
              <Route path="/labirinto" element={<LabirintoSintilhar />} />
              <Route path="/bestiario" element={<Bestiario />} />
              <Route path="/missoes" element={<QuestsPage />} />
              <Route path="/santuario" element={<SecretSanctuary />} />
              <Route path="/genai-test" element={<GenAITest />} />
              <Route path="/forum" element={<Forum />} />
            </Routes>
            <OracleWidget />
          </Layout>
        </GameProvider>
      </AuthProvider>
    </Router>
  );
};

export default App;
