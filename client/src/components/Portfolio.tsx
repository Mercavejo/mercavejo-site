import { useEffect, useMemo, useState } from 'react';
import { X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

type PortfolioItem = { title: string; category: 'Social Media' | 'Design'; image: string };
const portfolioItems: PortfolioItem[] = [
  { title: 'Exonline', category: 'Design', image: '/images/web/arte-exonlinearte.webp' },
  { title: 'Optica Brasil', category: 'Design', image: '/images/web/arte-opticaarte.webp' },
  { title: 'Sublime', category: 'Design', image: '/images/web/arte-sublimearte.webp' },
  { title: 'Mercavejo', category: 'Design', image: '/images/web/arte-mercavejoarte.webp' },
  { title: 'Faveni', category: 'Social Media', image: '/images/web/arte-faveniarte.webp' },
  { title: 'Netflex', category: 'Social Media', image: '/images/web/arte-netflexarte.webp' },
  { title: 'Rio Fibra', category: 'Social Media', image: '/images/web/arte-riofibraarte.webp' },
  { title: 'Açougue Scoz', category: 'Social Media', image: '/images/web/arte-scozarte.webp' },
];

export default function Portfolio() {
  const [category, setCategory] = useState<'Todos' | PortfolioItem['category']>('Todos');
  const [openItem, setOpenItem] = useState<PortfolioItem | null>(null);
  const items = useMemo(() => category === 'Todos' ? portfolioItems : portfolioItems.filter((item) => item.category === category), [category]);

  useEffect(() => {
    if (!openItem) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (event: KeyboardEvent) => event.key === 'Escape' && setOpenItem(null);
    window.addEventListener('keydown', onKeyDown);
    return () => { document.body.style.overflow = previous; window.removeEventListener('keydown', onKeyDown); };
  }, [openItem]);

  return (
    <section id="portfolio" className="bg-slate-50 py-20 sm:py-28">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
          <h2 className="mb-3 font-display text-4xl text-[#0F3A7D] sm:text-5xl">Portfólio de Impacto</h2>
          <p className="mx-auto max-w-2xl text-base text-slate-600 sm:text-lg">Transformando marcas através de design estratégico e gestão de alta performance.</p>
        </div>

        <div className="mb-10 flex justify-center gap-2">
          {(['Todos', 'Design', 'Social Media'] as const).map((item) => (
            <button key={item} type="button" onClick={() => setCategory(item)} aria-pressed={category === item} className={`min-h-11 rounded-full px-5 text-sm font-semibold transition ${category === item ? 'bg-[#0F3A7D] text-white' : 'border border-slate-200 bg-white text-[#0F3A7D] hover:bg-[#0F3A7D]/5'}`}>
              {item}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-4">
          {items.map((item) => (
            <button
              key={item.title}
              type="button"
              onClick={() => setOpenItem(item)}
              className="group relative block aspect-[4/5] w-full overflow-hidden rounded-2xl bg-slate-900 text-left shadow-sm transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md"
              aria-label={`Abrir ${item.title}`}
            >
              <img src={item.image} alt={item.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
              <div className="absolute inset-x-3 bottom-3 z-10">
                <span className="block truncate text-sm font-semibold text-white sm:text-base">{item.title}</span>
                <span className="text-xs text-white/75">{item.category}</span>
              </div>
            </button>
          ))}
        </div>

        <AnimatePresence>
          {openItem && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[99999] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md" role="dialog" aria-modal="true" onClick={() => setOpenItem(null)}>
              <motion.div initial={{ scale: 0.94 }} animate={{ scale: 1 }} exit={{ scale: 0.94 }} className="relative" onClick={(event) => event.stopPropagation()}>
                <button type="button" onClick={() => setOpenItem(null)} aria-label="Fechar" className="absolute -right-3 -top-3 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white text-black shadow-xl"><X className="h-5 w-5" /></button>
                <img src={openItem.image} alt={openItem.title} className="block max-h-[85vh] max-w-[92vw] rounded-lg object-contain shadow-2xl" />
                <div className="absolute bottom-5 left-5 text-white"><h3 className="text-2xl font-bold drop-shadow-lg">{openItem.title}</h3><p className="text-white/80">{openItem.category}</p></div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
