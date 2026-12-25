import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Play, Pause, Volume2, VolumeX, Sparkles } from 'lucide-react';
import logo from '../../assets/images/nav-logo.png';
import promoVideo from '../../assets/images/section/nxrlab/competition.mp4';

/**
 * Swap AUTH_VIDEO_AD_SRC with any MP4 URL or imported video file to update the Video Ad
 * on both the Sign-In (/login) and Sign-Up (/sign-up) pages at once.
 */
const AUTH_VIDEO_AD_SRC = promoVideo;

const TESTIMONIALS = [
  {
    quote:
      'Joining TechnoXian RoboClub helped my son build his first autonomous line-following robot and compete nationally.',
    author: 'Mrs. Adebayo — Lagos Parent',
  },
  {
    quote:
      'The hands-on NXR Lab mentorship and CBT assessments prepared our school team for the World Robotics Championship.',
    author: 'Engr. Ibrahim — STEM Coordinator, Abuja',
  },
  {
    quote:
      'From zero coding experience to building IoT robotics projects in 8 weeks — the instructors are truly world-class.',
    author: 'Chidinma O. — RoboClub Alumni',
  },
];

const AuthSidePanel = () => {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [slideIdx, setSlideIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  const togglePlay = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play().catch(() => {});
      setIsPlaying(true);
    } else {
      vid.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.muted = !vid.muted;
    setIsMuted(vid.muted);
  };

  const currentTestimonial = TESTIMONIALS[slideIdx];

  return (
    <aside className="hidden lg:flex lg:w-[360px] xl:w-[390px] h-full shrink-0 bg-gradient-to-b from-[#064E3B] via-[#065F46] to-[#047857] text-white p-5 flex-col justify-between relative overflow-hidden">
      <div className="absolute -top-24 -right-24 w-56 h-56 rounded-full bg-white/10 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-56 h-56 rounded-full bg-emerald-300/15 blur-3xl pointer-events-none" />

      {/* Top Logo + Video Ad Showcase */}
      <div className="relative z-10 space-y-4">
        <Link
          to="/"
          className="inline-flex items-center gap-2 bg-white/95 px-3 py-1.5 rounded-xl shadow-md"
        >
          <img src={logo} alt="TechnoXian Nigeria" className="h-5 object-contain" />
        </Link>

        {/* Dedicated Video Ad Frame (Amdari-style) */}
        <div className="space-y-2">
          <div className="relative aspect-video w-full rounded-xl overflow-hidden border border-white/20 bg-black/60 shadow-xl group">
            <video
              ref={videoRef}
              src={AUTH_VIDEO_AD_SRC}
              autoPlay
              muted
              loop
              playsInline
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              className="w-full h-full object-cover"
            />
            {/* Top-left Spotlight Tag */}
            <div className="absolute top-2 left-2 px-2 py-0.5 rounded-md bg-black/55 backdrop-blur-sm border border-white/15 text-[10px] font-bold tracking-wide text-emerald-200 flex items-center gap-1">
              <Sparkles size={10} className="text-amber-300" />
              <span>Featured Spotlight</span>
            </div>

            {/* Subtle Video Controls */}
            <div className="absolute bottom-2 right-2 flex items-center gap-1.5">
              <button
                type="button"
                onClick={togglePlay}
                className="h-7 w-7 rounded-lg bg-black/60 hover:bg-black/80 text-white border border-white/20 flex items-center justify-center transition-colors"
                aria-label={isPlaying ? 'Pause video' : 'Play video'}
              >
                {isPlaying ? <Pause size={12} /> : <Play size={12} />}
              </button>
              <button
                type="button"
                onClick={toggleMute}
                className="h-7 w-7 rounded-lg bg-black/60 hover:bg-black/80 text-white border border-white/20 flex items-center justify-center transition-colors"
                aria-label={isMuted ? 'Unmute video' : 'Mute video'}
              >
                {isMuted ? <VolumeX size={12} /> : <Volume2 size={12} />}
              </button>
            </div>
          </div>

          <p className="text-[11.5px] text-emerald-100/90 leading-snug">
            World Robotics Championship &amp; NXR Lab — hands-on robotics, AI &amp; STEM innovation across Nigeria.
          </p>
        </div>
      </div>

      {/* Rotating Testimonials Card (Identical on Sign-In & Sign-Up) */}
      <div className="relative z-10 p-4 rounded-2xl bg-white/10 border border-white/15 space-y-2.5">
        <p className="text-[10.5px] font-bold uppercase tracking-wider text-emerald-200">
          Trusted Across Nigeria
        </p>
        <p className="text-[12px] text-white/95 leading-relaxed min-h-[54px]">
          &ldquo;{currentTestimonial.quote}&rdquo;
        </p>
        <div className="flex items-center justify-between pt-1 gap-2">
          <div className="flex items-center gap-1.5">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setSlideIdx(i)}
                className={`h-1.5 rounded-full transition-all ${
                  i === slideIdx ? 'w-4 bg-amber-400' : 'w-1.5 bg-white/35 hover:bg-white/60'
                }`}
                aria-label={`Testimonial ${i + 1}`}
              />
            ))}
          </div>
          <span className="text-[10.5px] font-semibold text-emerald-100 truncate">
            {currentTestimonial.author}
          </span>
        </div>
      </div>
    </aside>
  );
};

export default AuthSidePanel;
