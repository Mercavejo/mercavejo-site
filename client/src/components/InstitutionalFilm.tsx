import { useRef, useState } from 'react';
import { Play, ArrowRight, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';

const destaques = [
  'Agência de marketing em Catanduva desde 2009',
  'Estúdio próprio de gravação, criação e estratégia no mesmo lugar',
  'Posicionamento, conteúdo e tráfego pago trabalhando juntos',
];

export default function InstitutionalFilm() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [tocando, setTocando] = useState(false);

  const tocar = () => {
    const video = videoRef.current;
    if (!video) return;
    setTocando(true);
    video.play().catch(() => undefined);
  };

  return (
    <section id="institucional" className="bg-[#0F3A7D] py-20 sm:py-28">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-14 text-center sm:mb-16">
          <div className="mb-5 inline-flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#d4b67b]" />
            <span className="text-sm font-semibold uppercase tracking-wider text-white/70">
              A Mercavejo em 36 segundos
            </span>
          </div>

          <h2 className="mb-6 font-display text-4xl text-white sm:text-5xl">
            Marketing que sustenta venda
          </h2>

          <p className="mx-auto max-w-2xl text-lg leading-relaxed text-white/75">
            Quem procura um serviço hoje decide antes de falar com você. Este é o nosso trabalho:
            fazer a sua empresa ser a resposta — com posicionamento, conteúdo e mídia paga.
          </p>
        </div>

        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <div className="order-1">
            <div className="group relative overflow-hidden rounded-2xl shadow-xl ring-1 ring-white/15">
              <video
                ref={videoRef}
                src="/images/mercavejo-institucional.mp4"
                poster="/images/mercavejo-institucional-poster.jpg"
                className="aspect-video w-full bg-black object-cover"
                controls={tocando}
                playsInline
                preload="none"
                onPlay={() => setTocando(true)}
                onPause={() => setTocando(false)}
                aria-label="Vídeo institucional da Mercavejo"
              />

              {!tocando && (
                <button
                  type="button"
                  onClick={tocar}
                  aria-label="Assistir ao vídeo institucional"
                  className="absolute inset-0 flex items-center justify-center bg-black/30 transition-colors hover:bg-black/45"
                >
                  <span className="flex h-20 w-20 items-center justify-center rounded-full bg-[#d4b67b] text-[#0F3A7D] shadow-2xl ring-4 ring-white/30 transition-transform duration-300 group-hover:scale-105">
                    <Play className="ml-1 h-8 w-8 fill-current" />
                  </span>
                </button>
              )}
            </div>
          </div>

          <div className="order-2">
            <ul className="mb-10 space-y-5">
              {destaques.map((item) => (
                <li key={item} className="flex items-start gap-4">
                  <span className="mt-1 flex h-7 w-7 flex-none items-center justify-center rounded-full bg-[#d4b67b]/20 text-[#d4b67b]">
                    <Check className="h-4 w-4" />
                  </span>
                  <span className="text-base leading-relaxed text-white/90">{item}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-col gap-3 sm:flex-row">
              <Button
                asChild
                size="lg"
                className="bg-[#d4b67b] font-semibold text-[#0F3A7D] hover:bg-[#c9a36a]"
              >
                <a
                  href="https://wa.me/5517996240418"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-umami-event="whatsapp_click"
                  data-umami-event-posicao="institucional"
                >
                  Falar com a Mercavejo
                  <ArrowRight className="ml-2 h-4 w-4" />
                </a>
              </Button>

              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white"
              >
                <a href="#services">Conhecer os serviços</a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
