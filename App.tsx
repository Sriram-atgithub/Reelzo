
import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import FindProvidersPage from './pages/FindProvidersPage';
import ProviderProfilePage from './pages/ProviderProfilePage';
import ClientDashboard from './pages/ClientDashboard';
import ProviderDashboard from './pages/ProviderDashboard';
import AdminDashboard from './pages/AdminDashboard';
import { Camera, Clapperboard, Users, BarChart2 } from 'lucide-react';

const App: React.FC = () => {
    return (
        <HashRouter>
            <div className="flex flex-col min-h-screen font-sans">
                <Header />
                <main className="flex-grow container mx-auto px-4 py-8">
                    <Routes>
                        <Route path="/" element={<Navigate to="/find-providers" replace />} />
                        <Route path="/find-providers" element={<FindProvidersPage />} />
                        <Route path="/provider/:id" element={<ProviderProfilePage />} />
                        <Route path="/dashboard/client" element={<ClientDashboard />} />
                        <Route path="/dashboard/provider" element={<ProviderDashboard />} />
                        <Route path="/dashboard/admin" element={<AdminDashboard />} />
                    </Routes>
                </main>
                <Footer />
            </div>
        </HashRouter>
    );
};

export default App;
