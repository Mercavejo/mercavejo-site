import { Button } from '@/components/ui/button';
import { TrendingUp, Search, FileText } from 'lucide-react';
import { trackLeadIntent } from '@/lib/analytics';

export default function Packages() {
  const whatsappPhone = '5517996240418';
  const whatsappMessage = encodeURIComponent(
    'Olá! Vim pelo site e gostaria de agendar minha análise gratuita de 30 minutos.'
  );
  const whatsappHref = `https://wa.me/${whatsappPhone}?text=${whatsappMessage}`;

  return (
    <section id="packages" className="py-20 sm:py-28 bg-slate-50 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-xl p-8 sm:p-12 border border-slate-100">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <div>
              <h2 className="text-2xl sm:text-3xl font-display text-[#0F3A7D] mb-4">
                Primeiros Passos para o Sucesso
              </h2>
              <p className="text-slate-600 mb-6">
                Agende uma <span className="font-bold text-[#0F3A7D]">análise gratuita de 30 minutos</span> e
                receba em 24h um relatório inicial com:
              </p>
              <ul className="space-y-4 text-slate-700">
                <li className="flex items-start gap-3">
                  <Search className="w-5 h-5 mt-1 text-[#d4b67b] shrink-0" />
                  <span><span className="font-semibold">Diagnóstico da concorrência</span> local e digital.</span>
                </li>
                <li className="flex items-start gap-3">
                  <TrendingUp className="w-5 h-5 mt-1 text-[#d4b67b] shrink-0" />
                  <span><span className="font-semibold">Oportunidades imediatas</span> de crescimento identificadas.</span>
                </li>
                <li className="flex items-start gap-3">
                  <FileText className="w-5 h-5 mt-1 text-[#d4b67b] shrink-0" />
                  <span><span className="font-semibold">Proposta personalizada</span> adaptada ao seu perfil e metas.</span>
                </li>
              </ul>
            </div>
            <div className="text-center">
              <Button
                asChild
                className="w-full lg:w-auto bg-[#0F3A7D] hover:bg-[#0a2555] text-white font-bold rounded-xl shadow-lg px-8 py-8 text-lg transition-all duration-300"
              >
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackLeadIntent('packages_free_analysis', 'analise_gratuita_30m')}
                  data-umami-event="whatsapp_click"
                  data-umami-event-posicao="pacotes"
                >
                  Agendar Análise Gratuita
                </a>
              </Button>
              <p className="text-xs text-slate-400 mt-4">Via WhatsApp</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
