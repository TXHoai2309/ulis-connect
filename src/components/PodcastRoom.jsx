import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, Share2, CalendarDays, ArrowRight, Loader2, Sparkles, PenLine } from 'lucide-react';
import { podcastEpisodes } from '../data/projectData';
import { siteConfig } from '../config';
import { usePlayer } from '../lib/player';
import { trackEvent } from '../lib/analytics';
import { isOnAir, releaseLabel } from '../lib/episodes';
import { shareLink } from '../lib/share';
import SoundWave from './ui/SoundWave';
import Sheet from './ui/Sheet';
import CarouselDots from './ui/CarouselDots';
import PlayerControls from './PlayerControls';
import MoodBar from './MoodCorner';

const epHash = (ep) => `#so-${ep.episodeNumber}`;

function PlayButton({ ep, size = 'md' }) {
  const { playTrack, isCurrent, isPlaying, isLoading } = usePlayer();
  const current = isCurrent(ep);
  const playing = current && isPlaying;
  const dim = size === 'lg' ? 'h-14 w-14' : 'h-12 w-12';
  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        playTrack(ep);
      }}
      className={`grid ${dim} shrink-0 place-items-center rounded-full shadow-button transition-transform active:scale-95 ${ep.audio ? 'bg-rosy-deep text-white hover:bg-rosy-ink' : 'bg-paper text-rosy-deep ring-1 ring-rosy/50'}`}
      aria-label={playing ? `Tạm dừng Tập ${ep.episodeNumber}` : `Nghe Tập ${ep.episodeNumber}`}
    >
      {current && isLoading ? <Loader2 className="h-5 w-5 animate-spin" /> : playing ? <Pause className="h-5 w-5 fill-current" /> : <Play className="ml-0.5 h-5 w-5 fill-current" />}
    </button>
  );
}

function StatusPill({ ep }) {
  return isOnAir(ep) ? (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-coral/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-rosy-deep">
      <span className="h-1.5 w-1.5 rounded-full bg-coral animate-onair" />
      On Air
    </span>
  ) : (
    <span className="inline-flex items-center rounded-full bg-sand px-2.5 py-1 text-xs font-bold uppercase tracking-wider text-cocoa-muted">Sắp phát sóng</span>
  );
}

/** Ngày phát: chỉ hiện khi nhóm đã xác nhận; `fallback` = hiện trạng thái thay cho ngày. */
function ReleaseDate({ ep, fallback = false }) {
  const label = releaseLabel(ep);
  if (!label) return fallback ? <StatusPill ep={ep} /> : null;
  return (
    <span className="inline-flex items-center gap-1.5 text-sm text-cocoa-muted">
      <CalendarDays className="h-4 w-4" />
      {label}
    </span>
  );
}

export default function PodcastRoom({ detailEpisode, setDetailEpisode, onOpenVoice }) {
  const { track, isCurrent, isPlaying, notify } = usePlayer();
  // Thứ tự hiển thị: ô đầu = ô lớn. Phát số nào thì số đó lên ô lớn, số đang ở ô lớn lùi về chỗ cũ của nó (khách yêu cầu 16/12/2026).
  const [order, setOrder] = useState(() => {
    const first = podcastEpisodes.find((e) => e.isFeatured) || podcastEpisodes[0];
    return [first.id, ...podcastEpisodes.filter((e) => e.id !== first.id).map((e) => e.id)];
  });
  useEffect(() => {
    if (!track || track.kind !== 'episode') return;
    setOrder((prev) => {
      const i = prev.indexOf(track.id);
      if (i <= 0) return prev;
      const next = [...prev];
      [next[0], next[i]] = [next[i], next[0]];
      return next;
    });
  }, [track]);
  const byId = (id) => podcastEpisodes.find((e) => e.id === id);
  const featured = byId(order[0]);
  const others = order.slice(1).map(byId);
  const rowRef = useRef(null);

  // Mở thẳng một tập khi link chia sẻ có dạng ...#so-02
  useEffect(() => {
    const match = podcastEpisodes.find((ep) => window.location.hash === epHash(ep));
    if (match) {
      setDetailEpisode(match);
      setTimeout(() => document.getElementById('podcast')?.scrollIntoView(), 50);
    }
  }, [setDetailEpisode]);

  const share = async (ep) => {
    const url = `${siteConfig.siteUrl}${epHash(ep)}`;
    const text = `ULIS Connect · Tập ${ep.episodeNumber}: ${ep.title}`;
    trackEvent(`chia-se-so-${ep.episodeNumber}`, `Chia sẻ Tập ${ep.episodeNumber}`);
    const result = await shareLink({ title: text, url });
    if (result === 'copied') notify('Đã sao chép liên kết — dán vào Zalo hoặc Messenger để chia sẻ nhé!');
    if (result === 'failed') notify(`Trình duyệt không cho sao chép. Bạn chép tay liên kết này nhé: ${url}`);
  };

  return (
    <section id="podcast" className="relative bg-blush py-9 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="reveal mb-7 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="eyebrow">
              <span className="h-2 w-2 rounded-full bg-coral animate-onair" />
              Các tập Podcast
            </p>
            <h2 className="section-title mt-3">THE PODCAST ROOM</h2>
            {/* Câu dẫn khách gửi 18/12/2026 */}
            <p className="mt-3 max-w-2xl text-sm sm:text-base text-cocoa-muted">Từ những câu chuyện trên giảng đường đến những tâm sự chân thành gắn liền với các mối quan tâm trong cuộc sống.</p>
          </div>
          <SoundWave active={isPlaying} bars={20} className="hidden h-9 md:flex" barClassName="bg-rosy" />
        </div>

        <MoodBar onOpenEpisode={setDetailEpisode} />

        <div className="grid gap-5 lg:grid-cols-12">
          {/* Tập 01 — tập nổi bật nhất */}
          <article
            role="button"
            tabIndex={0}
            onClick={() => setDetailEpisode(featured)}
            onKeyDown={(e) => e.target === e.currentTarget && (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), setDetailEpisode(featured))}
            className="card tappable reveal group overflow-hidden lg:col-span-7"
          >
            <div className="relative px-5 pt-5 sm:px-7 sm:pt-7">
              <div className="relative">
                {/* Đĩa than ló ra phía sau, đứng yên (anh chốt 16/12/2026: không quay khi phát) */}
                <div
                  className="absolute -right-3 top-1/2 hidden h-[78%] aspect-square -translate-y-1/2 rounded-full shadow-soft sm:block"
                  style={{ backgroundImage: 'repeating-radial-gradient(circle, #4a3434 0 2px, #5c4242 2px 4px)' }}
                  aria-hidden="true"
                >
                  <span className="absolute left-1/2 top-1/2 h-1/3 w-1/3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-rosy" />
                </div>
                <div className="relative aspect-[16/10] overflow-hidden rounded-2xl sm:w-[88%]">
                  <img src={featured.coverImg} alt={featured.title} className={`h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 ${featured.imgPos || ''}`} loading="lazy" />
                  <div className="absolute left-3 top-3 flex flex-wrap gap-2">
                    <span className="rounded-full bg-rosy-deep px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">{featured.badge} · Nổi bật</span>
                    <StatusPill ep={featured} />
                  </div>
                </div>
              </div>
            </div>
            <div className="p-5 sm:p-6">
              <p className="text-sm font-semibold text-rosy-deep">{featured.theme}</p>
              <h3 className="mt-1.5 text-xl font-bold leading-snug sm:text-[1.7rem]">{featured.title}</h3>
              <p className="mt-2 text-sm sm:text-[16px] leading-relaxed text-cocoa-muted sm:hidden">{featured.shortDesc}</p>
              {/* Mô tả dài (khách 18/12) → thẻ lớn chỉ hiện đoạn đầu, tối đa 4 dòng; đọc đủ trong cửa sổ chi tiết */}
              <p className="mt-3 hidden text-sm sm:text-[16px] leading-relaxed text-cocoa-muted sm:line-clamp-4">{featured.description.split('\n\n')[0]}</p>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                {featured.audio && <PlayButton ep={featured} size="lg" />}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setDetailEpisode(featured);
                  }}
                  className={featured.audio ? 'btn-ghost !py-3' : 'btn-primary !py-3'}
                >
                  {featured.audio ? 'Chi tiết tập' : 'Xem giới thiệu'}
                  <ArrowRight className="h-4 w-4" />
                </button>
                <ReleaseDate ep={featured} />
              </div>
            </div>
          </article>

          {/* Tập 02 – 04 */}
          <div className="min-w-0 lg:col-span-5">
          <div ref={rowRef} className="snap-row -mx-4 flex gap-4 overflow-x-auto px-4 pb-2 lg:mx-0 lg:h-full lg:flex-col lg:overflow-visible lg:px-0 lg:pb-0">
            {others.map((ep) => (
              <article
                key={ep.id}
                role="button"
                tabIndex={0}
                onClick={() => setDetailEpisode(ep)}
                onKeyDown={(e) => e.target === e.currentTarget && (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), setDetailEpisode(ep))}
                className={`card tappable group flex w-[82%] shrink-0 flex-col overflow-hidden sm:w-80 lg:w-auto lg:flex-1 lg:flex-row lg:items-center lg:gap-4 lg:p-4 ${isCurrent(ep) ? 'ring-2 ring-rosy-deep' : ''}`}
              >
                <div className="relative aspect-[16/9] overflow-hidden lg:aspect-square lg:w-32 lg:shrink-0 xl:w-40 lg:rounded-2xl">
                  <img src={ep.coverImg} alt={ep.title} className={`h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 ${ep.imgPos || ''}`} loading="lazy" />
                  <span className="absolute left-2 top-2 rounded-full bg-rosy-deep px-2.5 py-0.5 text-xs font-bold text-white lg:hidden">{ep.badge}</span>
                </div>
                <div className="flex flex-1 items-start gap-3 p-4 lg:p-0">
                  <div className="flex h-full min-w-0 flex-1 flex-col lg:h-auto">
                    <p className="hidden text-xs font-bold uppercase tracking-wider text-rosy-deep lg:block">{ep.badge}</p>
                    <h3 className="text-base font-bold leading-snug">{ep.title}</h3>
                    <p className="mt-1 text-sm text-cocoa-muted">{ep.theme}</p>
                    <div className="mt-auto flex flex-wrap items-center gap-x-2 gap-y-1 pt-2.5 sm:gap-x-3">
                      <StatusPill ep={ep} />
                      {!ep.audio && (
                        <span className="inline-flex items-center gap-1 text-sm font-semibold text-rosy-deep">
                          Xem giới thiệu <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </span>
                      )}
                    </div>
                  </div>
                  {ep.audio && <PlayButton ep={ep} />}
                </div>
              </article>
            ))}
          </div>
          <CarouselDots rowRef={rowRef} count={others.length} label="Chuyển giữa các tập podcast" className="lg:hidden" />
          </div>
        </div>

        {/* Khung cảm nhận đi theo số đang nghe (= số ở ô lớn) — khách yêu cầu 16/12/2026. Mở Hòm thư, chọn sẵn "Cảm nhận Tập 0X". */}
        <div className="reveal mt-8 flex flex-col gap-5 rounded-[2rem] border border-line bg-paper p-6 shadow-soft sm:mt-10 sm:p-7 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl">
            <p className="text-[14px] font-medium text-rosy-deep">Cảm nhận {featured.badge}</p>
            {/* Tiêu đề khách đổi 18/12/2026 */}
            <h3 className="mt-1 text-xl font-bold leading-snug text-cocoa sm:text-2xl">Những rung cảm và cảm xúc, kỷ niệm cùng trải nghiệm đáng nhớ gửi gắm đến hòm thư của ULIS Connect</h3>
            <p className="mt-2 text-sm leading-relaxed text-cocoa-muted sm:text-[16px]">
              Bạn đang nghe Tập {featured.episodeNumber} “{featured.title}”
              <br />
              Viết cảm nhận gửi đến U-Podcast, sử dụng tính năng ẩn danh nếu bạn ưu tiên sự riêng tư.
            </p>
          </div>
          <button type="button" onClick={() => onOpenVoice?.(`Cảm nhận ${featured.badge}`)} className="btn-primary shrink-0 self-start md:self-auto">
            <PenLine className="h-4 w-4" />
            Viết cảm nhận
          </button>
        </div>
      </div>

      {/* Cửa sổ chi tiết tập: ảnh bìa, tên, mô tả, thanh phát, chia sẻ */}
      <Sheet open={!!detailEpisode} onClose={() => setDetailEpisode(null)} hideHeader size="lg" bodyClassName="">
        {detailEpisode && (
          <div>
            <div className="relative aspect-[16/8] overflow-hidden">
              <img src={detailEpisode.coverImg} alt={detailEpisode.title} className={`h-full w-full object-cover ${detailEpisode.imgPos || ''}`} />
              <div className="absolute inset-0 bg-gradient-to-t from-cocoa/80 via-cocoa/20 to-transparent" />
              <div className="absolute bottom-4 left-5 right-5 sm:bottom-6 sm:left-8 sm:right-8">
                <div className="mb-2 flex flex-wrap gap-2">
                  <span className="rounded-full bg-white px-3 py-1 text-xs font-bold uppercase tracking-wider text-rosy-deep">{detailEpisode.badge}</span>
                  <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-semibold text-white backdrop-blur">{detailEpisode.theme}</span>
                </div>
                <h3 className="text-2xl font-bold leading-snug text-white sm:text-3xl">{detailEpisode.title}</h3>
              </div>
            </div>
            <div className="space-y-6 p-6 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <ReleaseDate ep={detailEpisode} fallback />
                <button type="button" onClick={() => share(detailEpisode)} className="btn-ghost !px-4 !py-2.5">
                  <Share2 className="h-4 w-4" />
                  Chia sẻ tập này
                </button>
              </div>
              <PlayerControls track={detailEpisode} />
              <div className="space-y-3 text-sm sm:text-[16px] leading-relaxed text-cocoa">
                {detailEpisode.description.split('\n\n').map((para) => (
                  <p key={para.slice(0, 24)}>{para}</p>
                ))}
              </div>
              <div>
                <p className="mb-3 flex items-center gap-2 text-sm font-bold uppercase tracking-[0.14em] text-rosy-deep">
                  <Sparkles className="h-4 w-4" />
                  Nội dung chính trong tập {detailEpisode.episodeNumber.replace(/^0/, '')}
                </p>
                {/* Mỗi ý: tiêu đề + câu hỏi gợi mở (khách 18/12). Câu hỏi dài nên xếp dọc, không chia 3 cột */}
                <ol className="grid gap-2.5">
                  {detailEpisode.points.map((p, i) => (
                    <li key={p.title} className="flex gap-3 rounded-2xl bg-blush/60 p-3.5 sm:p-4">
                      <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-rosy-deep text-xs font-bold text-white">{i + 1}</span>
                      <div className="min-w-0">
                        <p className="text-sm font-bold leading-snug text-cocoa sm:text-base">{p.title}</p>
                        <p className="mt-1 text-sm leading-relaxed text-cocoa-muted">{p.question}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        )}
      </Sheet>
    </section>
  );
}
