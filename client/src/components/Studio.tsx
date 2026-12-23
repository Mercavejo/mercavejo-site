import { Button } from '@/components/ui/button';
import { useLocation } from 'wouter';
import { Mic2, Star } from 'lucide-react';

const podcasts = [
  { name: 'Treina que Sara', href: 'https://www.instagram.com/treinaquesara/' },
  { name: 'Antes da consulta', href: 'https://www.instagram.com/podcastantesdaconsulta/' },
  { name: 'Café com Zakia', href: 'https://www.instagram.com/cafecomzakia/' },
  { name: 'Sai do raso', href: 'https://www.instagram.com/lamanna_psicologa/' },
  { name: 'Gente amiga', href: 'https://www.instagram.com/podcastgenteamiga/' },
  { name: 'Entre Mães no Espectro', href: 'https://www.instagram.com/entremaesnoespectro/' },
  { name: 'Consert Cast', href: 'https://www.instagram.com/consertcast/' },
  { name: 'SeAmar Podcast', href: 'https://www.instagram.com/seamarpodcast/' },
  { name: 'Kung-Fu Cast', href: 'https://www.instagram.com/tigresdeshaolin/' },
  { name: 'CeC Vida e Negócios', href: 'https://www.instagram.com/cecvidaenegociopodcast/' },
];

export default function Studio() {
  const [, setLocation] = useLocation();

  return (
    <section id="studio" className="border-y border-slate-200 bg-slate-50 py-20 sm:py-28">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-14 text-center sm:mb-16">
          <div className="mb-4 inline-flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#d4b67b]" />
            <span className="text-sm font-semibold uppercase tracking-wider text-slate-500">
              Exclusividade em Catanduva
            </span>
          </div>

          <h2 className="mb-5 font-display text-4xl text-[#0F3A7D] sm:text-5xl">
            Estúdio Mercavejo
          </h2>

          <p className="mx-auto max-w-2xl text-lg leading-relaxed text-slate-600">
            A única agência da região com estrutura própria de gravação para elevar o nível do seu posicionamento.
          </p>
        </div>

        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <div className="order-2 lg:order-1">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <div className="mb-5 flex items-center gap-3">
                <div className="rounded-lg bg-[#0F3A7D]/10 p-2 text-[#0F3A7D]">
                  <Mic2 className="h-6 w-6" />
                </div>
                <h3 className="font-display text-xl text-[#0F3A7D] sm:text-2xl">
                  Hub de Conteúdo
                </h3>
              </div>

              <p className="mb-6 leading-relaxed text-slate-600">
                O Estúdio Mercavejo é o berço de grandes conversas que geram resultados reais. Mais do que um espaço de gravação, oferecemos a estrutura completa para transformar sua expertise em autoridade digital.
              </p>

              <div className="mb-8 space-y-4">
                <p className="text-xs font-bold uppercase tracking-widest text-[#0F3A7D]">
                  Podcasts gravados aqui:
                </p>
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {podcasts.map((podcast) => (
                    <a
                      key={podcast.name}
                      href={podcast.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center gap-2.5 text-slate-700 transition-colors hover:text-[#0F3A7D]"
                    >
                      <Star className="h-4 w-4 shrink-0 text-[#d4b67b] fill-[#d4b67b]/30 transition-all group-hover:fill-[#d4b67b]" />
                      <span className="text-sm font-medium underline-offset-4 group-hover:underline">
                        {podcast.name}
                      </span>
                    </a>
                  ))}
                </div>
              </div>

              <Button
                className="w-full rounded-xl bg-[#0F3A7D] px-4 py-6 text-sm font-bold text-white transition-colors duration-200 hover:bg-[#0a2a5c]"
                onClick={() => {
                  setLocation('/podcast');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              >
                Saiba mais sobre o Estúdio
              </Button>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <div className="group overflow-hidden rounded-2xl bg-slate-200 shadow-lg ring-1 ring-slate-200">
              <img
                src="/images/web/estudio.webp"
                alt="Estúdio Mercavejo"
                className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
