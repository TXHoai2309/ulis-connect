import React, { useCallback, useEffect, useState } from 'react';
import { Mail } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import BenefitsSection from './components/BenefitsSection';
import MoodCorner from './components/MoodCorner';
import PodcastRoom from './components/PodcastRoom';
import ConnectionWall from './components/ConnectionWall';
import Activities from './components/Activities';
import VoiceBox from './components/VoiceBox';
import Footer from './components/Footer';
import MiniPlayerBar from './components/MiniPlayerBar';
import VoiceSheet from './components/VoiceSheet';
import RegistrationSheet from './components/RegistrationSheet';
import Toast from './components/ui/Toast';
import { PlayerProvider, usePlayer } from './lib/player';
import { initAnalytics } from './lib/analytics';
import useReveal from './lib/useReveal';

function Page() {
  const { miniVisible } = usePlayer();
  const [voiceOpen, setVoiceOpen] = useState(false);
  const [registerOpen, setRegisterOpen] = useState(false);
  const [registerDefault, setRegisterDefault] = useState(undefined);
  const [detailEpisode, setDetailEpisode] = useState(null);

  const [hideFab, setHideFab] = useState(true);

  useReveal();
  useEffect(() => initAnalytics(), []);

  // Nút "Gửi tâm sự" nổi: ẩn ở đầu trang (đã có nút trong Hero), ở Hòm thư và chân trang
  useEffect(() => {
    const targets = ['hero', 'voice-box', 'footer'].map((id) => document.getElementById(id)).filter(Boolean);
    if (!('IntersectionObserver' in window)) return undefined;
    const visible = new Set();
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => (e.isIntersecting ? visible.add(e.target.id) : visible.delete(e.target.id)));
        setHideFab(visible.size > 0);
      },
      { threshold: 0.15 }
    );
    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, []);

  const openVoice = useCallback(() => setVoiceOpen(true), []);
  const openRegister = useCallback((activity) => {
    setRegisterDefault(typeof activity === 'string' ? activity : undefined);
    setRegisterOpen(true);
  }, []);
  const openEpisode = useCallback((ep) => {
    setDetailEpisode(ep);
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-shell text-cocoa">
      <a href="#about" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-full focus:bg-rosy-deep focus:px-4 focus:py-2 focus:text-white">
        Bỏ qua phần đầu trang
      </a>
      <Navbar onOpenVoice={openVoice} onOpenRegister={openRegister} />

      <main className="flex-1">
        {/* 1. Trang chủ */}
        <Hero onOpenVoice={openVoice} />
        {/* 2. Về dự án */}
        <AboutSection />
        {/* 3. Lợi ích */}
        <BenefitsSection onOpenRegister={() => openRegister()} />
        {/* Góc dừng chân: chọn tâm trạng → gợi ý tập + góc hít thở */}
        <MoodCorner onOpenEpisode={openEpisode} onOpenVoice={openVoice} />
        {/* 4. Các số Podcast */}
        <PodcastRoom detailEpisode={detailEpisode} setDetailEpisode={setDetailEpisode} />
        {/* 5. Cảm nhận ULISers */}
        <ConnectionWall onOpenVoice={openVoice} />
        {/* Hoạt động trực tiếp + Đăng ký tham gia (tiêu chí 7) */}
        <Activities onOpenRegister={openRegister} />
        {/* 6. Gửi tâm sự */}
        <VoiceBox onOpenVoice={openVoice} />
      </main>

      {/* 7. Liên hệ */}
      <Footer onOpenRegister={openRegister} />

      {/* Nút "Gửi tâm sự" nổi trên điện thoại */}
      <button
        type="button"
        onClick={openVoice}
        aria-hidden={hideFab}
        tabIndex={hideFab ? -1 : 0}
        className={`fixed right-4 z-30 inline-flex min-h-[48px] items-center gap-2 rounded-full bg-rosy-deep px-5 text-sm font-bold text-white shadow-lift transition-all duration-300 sm:hidden ${miniVisible ? 'bottom-[7.5rem]' : 'bottom-5'} ${hideFab ? 'pointer-events-none translate-y-4 opacity-0' : 'opacity-100'}`}
      >
        <Mail className="h-4 w-4" />
        Gửi tâm sự
      </button>

      <MiniPlayerBar onOpenEpisode={openEpisode} />
      <VoiceSheet open={voiceOpen} onClose={() => setVoiceOpen(false)} />
      <RegistrationSheet open={registerOpen} onClose={() => setRegisterOpen(false)} defaultActivity={registerDefault} />
      <Toast />
    </div>
  );
}

export default function App() {
  return (
    <PlayerProvider>
      <Page />
    </PlayerProvider>
  );
}
