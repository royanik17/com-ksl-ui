import { useState } from 'react';
import { ToastProvider } from './context/ToastContext';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import VisionSection from './components/VisionSection';
import TeamsSection from './components/TeamsSection';
import SponsorsSection from './components/SponsorsSection';
import HighlightsSection from './components/HighlightsSection';
import AwardsSection from './components/AwardsSection';
import NewsSection from './components/NewsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import CaptainSection from './components/CaptainSection';
import AuctionPlayersSection from './components/AuctionPlayersSection';
import AuctionAnnouncement from './components/AuctionAnnouncement';
import AuctionHighlightsSection from './components/AuctionHighlightsSection';
import TournamentBracket from './components/TournamentBracket';

export default function App() {
  const [registerOpen, setRegisterOpen] = useState(false);
  const [enquiryType, setEnquiryType] = useState('General Enquiry');

  return (
    <ToastProvider>
      <div className="min-h-screen flex flex-col bg-white text-slate-900">
        <Navbar onOpenRegister={() => setRegisterOpen(true)} />
        <main className="flex-1">
          <HeroSection onOpenRegister={() => setRegisterOpen(true)} />
          <AboutSection />
          <VisionSection />
          <TeamsSection />
          <TournamentBracket />
          <CaptainSection />
          <AuctionAnnouncement />
          <AuctionHighlightsSection />
          <AuctionPlayersSection />
          <SponsorsSection onBecomeSponsor={() => setEnquiryType('Sponsorship Enquiry')} />
          <HighlightsSection />
          <AwardsSection />
          <NewsSection />
          <ContactSection defaultEnquiryType={enquiryType} />
        </main>
        <Footer />
      </div>
    </ToastProvider>
  );
}
