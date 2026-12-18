import React from 'react';
import { AgriProvider, useAgri } from './context/AgriContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import AuthModal from './components/AuthModal';
import ToastBanner from './components/ToastBanner';
import HomePage from './pages/HomePage';
import DashboardPage from './pages/DashboardPage';
import DiseaseDetectionPage from './pages/DiseaseDetectionPage';
import SoilMonitoringPage from './pages/SoilMonitoringPage';
import SmartIrrigationPage from './pages/SmartIrrigationPage';
import FarmingTipsPage from './pages/FarmingTipsPage';
import NotificationsPage from './pages/NotificationsPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';

function AgriCareShell() {
  const { activePage } = useAgri();

  const renderPage = () => {
    switch (activePage) {
      case 'home':
        return <HomePage />;
      case 'dashboard':
        return <DashboardPage />;
      case 'disease':
        return <DiseaseDetectionPage />;
      case 'soil':
        return <SoilMonitoringPage />;
      case 'irrigation':
        return <SmartIrrigationPage />;
      case 'tips':
        return <FarmingTipsPage />;
      case 'notifications':
        return <NotificationsPage />;
      case 'about':
        return <AboutPage />;
      case 'contact':
        return <ContactPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#f8fcf9]">
      <Navbar />
      <main className="flex-1">{renderPage()}</main>
      <Footer />
      <AuthModal />
      <ToastBanner />
    </div>
  );
}

export default function App() {
  return (
    <AgriProvider>
      <AgriCareShell />
    </AgriProvider>
  );
}
