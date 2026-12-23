import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { ArrowRight, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { trackLeadIntent } from '@/lib/analytics';

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    // O vídeo (3,4 MB) só começa a baixar depois que a página terminou de carregar.
    const start = () => {
      video.play().catch(() => setIsPlaying(false));
    };
    if (document.readyState === 'complete') {
      start();
      return;
    }
    window.addEventListener('load', start, { once: true });
    return () => window.removeEventListener('load', start);
  }, []);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    const nextMuted = !isMuted;
    video.muted = nextMuted;
    setIsMuted(nextMuted);
  };

  return (
    <section className="bg-white py-12 sm:py-16 lg:min-h-[calc(100vh-5rem)] lg:flex lg:items-center">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Sem fade: é o maior texto da tela e precisa aparecer na primeira pintura. */}
          <motion.div
            initial={{ y: 12 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="lg:col-span-7"
          >
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#0F3A7D]/70 sm:text-sm">
              Catanduva, SP · Desde 2009
            </p>

            <h1 className="mb-5 font-display text-4xl leading-[1.06] tracking-tight text-[#0F3A7D] sm:text-5xl lg:text-[3.5rem]">
              Agência de marketing, sites e estúdio de podcast em Catanduva.
            </h1>

            <p className="mb-8 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Tráfego pago, gestão de redes sociais, criação de sites e gravação em estúdio próprio para clínicas, profissionais e empresas da região.
            </p>

            <div className="flex flex-col gap-3 sm:flex-row sm:gap-4">
              <Button
                className="w-full bg-[#0F3A7D] px-6 py-6 text-base font-semibold text-white transition-colors duration-200 hover:bg-[#0a2a5c] sm:w-auto sm:px-7"
                onClick={() => { trackLeadIntent('hero_cta', 'analise_gratuita'); document.getElementById('packages')?.scrollIntoView({ behavior: 'smooth' }); }}
              >
                Agendar Análise Gratuita <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                className="w-full border border-[#0F3A7D]/30 px-6 py-6 text-base font-semibold text-[#0F3A7D] transition-colors duration-200 hover:border-[#0F3A7D] hover:bg-[#0F3A7D]/5 sm:w-auto sm:px-7"
                onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Conheça Nossos Serviços
              </Button>
            </div>

            <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-slate-200 pt-6">
              <div>
                <dt className="text-xs text-slate-500 sm:text-sm">Mercado</dt>
                <dd className="mt-1 font-display text-xl font-bold text-[#0F3A7D] sm:text-2xl">16+ anos</dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500 sm:text-sm">Gestão contínua</dt>
                <dd className="mt-1 font-display text-xl font-bold text-[#0F3A7D] sm:text-2xl">21 marcas</dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500 sm:text-sm">Estúdio próprio</dt>
                <dd className="mt-1 font-display text-xl font-bold text-[#0F3A7D] sm:text-2xl">10 podcasts</dd>
              </div>
            </dl>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08, ease: 'easeOut' }}
            className="flex justify-center lg:col-span-5 lg:justify-end"
          >
            <div className="relative w-full max-w-[330px] overflow-hidden rounded-2xl bg-slate-900 shadow-lg ring-1 ring-slate-200/80">
              <video
                ref={videoRef}
                src="/images/mercavejo-hero.mp4"
                poster="/images/web/estudio-capa.webp"
                muted={isMuted}
                loop
                playsInline
                preload="none"
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
                aria-label="Tour pelo espaço e estúdio da Mercavejo em Catanduva"
                className="aspect-[9/16] w-full object-cover"
              />

              <div className="absolute bottom-3 right-3 z-10 flex items-center gap-2">
                <button
                  type="button"
                  onClick={toggleMute}
                  aria-label={isMuted ? 'Ativar som do vídeo' : 'Silenciar vídeo'}
                  aria-pressed={!isMuted}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-black/65 text-white backdrop-blur-sm transition-colors hover:bg-black/85"
                >
                  {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                </button>
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label={isPlaying ? 'Pausar vídeo' : 'Reproduzir vídeo'}
                  aria-pressed={!isPlaying}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-black/65 text-white backdrop-blur-sm transition-colors hover:bg-black/85"
                >
                  {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
