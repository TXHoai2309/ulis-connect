import React, { useCallback, useEffect, useState } from 'react';
import { Mail } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import BenefitsSection from './components/BenefitsSection';
import PodcastRoom from './components/PodcastRoom';
import ConnectionWall from './components/ConnectionWall';
import Activities from './components/Activities';
import VoiceBox from './components/VoiceBox';
import Footer from './components/Footer';
import MiniPlayerBar from './components/MiniPlayerBar';
import RegistrationSheet from './components/RegistrationSheet';
import VoiceForm from './components/VoiceForm';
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

  // Mọi nút "Gửi tâm sự" mở cửa sổ form ngay tại chỗ, không cuộn trang (anh chốt 11/12)
  // type: loại thư chọn sẵn (vd. 'Cảm nhận Số 01'); bấm từ nút thường thì để trống
  const [voiceType, setVoiceType] = useState(undefined);
  const openVoice = useCallback((type) => {
    setVoiceType(typeof type === 'string' ? type : undefined);
    setVoiceOpen(true);
  }, []);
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
        {/* 4. Các số Podcast (có thanh chọn tâm trạng + bài hít thở) */}
        <PodcastRoom detailEpisode={detailEpisode} setDetailEpisode={setDetailEpisode} onOpenVoice={openVoice} />
        {/* Hoạt động trực tiếp + Đăng ký tham gia (tiêu chí 7) */}
        <Activities onOpenRegister={openRegister} />
        {/* 5. Cảm nhận ULISers */}
        <ConnectionWall onOpenVoice={openVoice} />
        {/* 6. Gửi tâm sự */}
        <VoiceBox />
      </main>

      {/* 7. Liên hệ */}
      <Footer onOpenRegister={openRegister} />

      {/* Nút "Gửi tâm sự" nổi trên điện thoại */}
      <button
        type="button"
        onClick={openVoice}
        aria-label="Gửi tâm sự"
        aria-hidden={hideFab}
        tabIndex={hideFab ? -1 : 0}
        className={`fixed right-4 z-30 grid h-[3.25rem] w-[3.25rem] place-items-center rounded-full bg-rosy-deep text-white shadow-lift ring-4 ring-shell/70 transition-all duration-300 sm:hidden ${miniVisible ? 'bottom-[7.5rem]' : 'bottom-5'} ${hideFab ? 'pointer-events-none translate-y-4 opacity-0' : 'opacity-100'}`}
      >
        <Mail className="h-5 w-5" />
      </button>

      {/* Chừa chỗ để thanh phát mini không che cuối trang */}
      {miniVisible && <div className="h-28 bg-cocoa" aria-hidden="true" />}

      <MiniPlayerBar onOpenEpisode={openEpisode} />
      <VoiceForm popup open={voiceOpen} defaultType={voiceType} onClose={() => setVoiceOpen(false)} />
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
