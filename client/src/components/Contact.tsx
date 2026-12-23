import { useEffect, useMemo, useState } from 'react';
import { trackFormSubmitSuccess, trackLeadIntent } from '@/lib/analytics';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Mail, Phone, MapPin, Send, MessageCircle } from 'lucide-react';
import { toast } from 'sonner';

type ContactReason = 'Orçamento' | 'Suporte' | 'Parceria' | 'Outros';

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [selectedService, setSelectedService] = useState<string>('');
  const [fallbackWhatsappUrl, setFallbackWhatsappUrl] = useState<string | null>(null);

  useEffect(() => {
    const handler = (event: Event) => {
      const detail = (event as CustomEvent<string>).detail;
      if (detail) {
        setSelectedService(detail);
        setForm((prev) => ({ ...prev, reason: 'Orçamento' }));
      }
    };
    window.addEventListener('mercavejo:select-service', handler);
    return () => window.removeEventListener('mercavejo:select-service', handler);
  }, []);

  const [form, setForm] = useState({
    name: '',
    email: '',
    reason: 'Orçamento' as ContactReason,
  });

  const nameError = submitted && form.name.trim().length < 2 ? 'Informe seu nome completo.' : '';
  const emailError =
    submitted && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())
      ? 'Informe um e-mail válido.'
      : '';

  const canSubmit = useMemo(() => {
    const nameOk = form.name.trim().length >= 2;
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim());
    const reasonOk = !!form.reason;
    return nameOk && emailOk && reasonOk && !isSubmitting;
  }, [form, isSubmitting]);

  // WhatsApp (número + mensagem pronta)
  const whatsappPhone = '5517996240418';
  const whatsappMessage = encodeURIComponent('Olá! Vim pelo site e gostaria de um orçamento.');
  const whatsappHref = `https://wa.me/${whatsappPhone}?text=${whatsappMessage}`;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);

    if (!canSubmit) {
      toast.error('Preencha nome e email corretamente.');
      return;
    }

    setIsSubmitting(true);
    setFallbackWhatsappUrl(null);
    const lines = [
      'Olá! Vim pelo site da Mercavejo.',
      `Nome: ${form.name.trim()}`,
      `E-mail: ${form.email.trim()}`,
      `Motivo: ${form.reason}`,
    ];
    if (selectedService) {
      lines.push(`Serviço de interesse: ${selectedService}`);
    }
    const message = encodeURIComponent(lines.join('\n'));
    const contactUrl = `https://wa.me/${whatsappPhone}?text=${message}`;
    const popup = window.open(contactUrl, '_blank', 'noopener,noreferrer');

    if (!popup) {
      setFallbackWhatsappUrl(contactUrl);
      toast.error('Pop-up bloqueado. Use o botão abaixo para abrir o WhatsApp.');
      setIsSubmitting(false);
      return;
    }

    trackLeadIntent('contact_form', selectedService || form.reason);
    trackFormSubmitSuccess();
    toast.success('WhatsApp aberto com sua mensagem pronta.');
    setForm({ name: '', email: '', reason: 'Orçamento' });
    setSelectedService('');
    setSubmitted(false);
    setIsSubmitting(false);
  };

  return (
    <section
      id="contact"
      className="bg-white py-20 sm:py-28"
    >
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
            <Card className="overflow-hidden rounded-2xl border border-slate-200 shadow-lg">
              <div className="grid grid-cols-1 lg:grid-cols-2">
                {/* LADO ESQUERDO (FORMULÁRIO) */}
                <div className="bg-white p-8 sm:p-10">
                  <div className="mb-8">
                    <h2 className="mb-4 font-display text-3xl text-[#0F3A7D] sm:text-4xl">
                      Entre em contato conosco
                    </h2>
                    <p className="leading-relaxed text-slate-600">
                      Estamos prontos para ajudar seu negócio a crescer. Descubra como podemos transformar sua estratégia de marketing.
                    </p>
                  </div>

                  {selectedService && (
                    <div className="mb-5 flex items-center justify-between gap-3 rounded-xl border border-[#d4b67b]/50 bg-[#d4b67b]/10 px-4 py-2.5 text-sm text-[#0F3A7D]">
                      <span>Serviço selecionado: <strong>{selectedService}</strong></span>
                      <button
                        type="button"
                        onClick={() => setSelectedService('')}
                        className="text-xs font-semibold underline hover:no-underline"
                      >
                        Remover
                      </button>
                    </div>
                  )}

                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    {/* Nome */}
                    <div className="space-y-1.5">
                      <label htmlFor="contact-name" className="text-sm font-bold uppercase tracking-wider text-slate-700">
                        Nome
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={form.name}
                        onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                        aria-invalid={!!nameError}
                        aria-describedby={nameError ? 'contact-name-error' : undefined}
                        className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3.5 outline-none transition-colors focus:border-[#0F3A7D] focus:ring-2 focus:ring-[#0F3A7D]/10"
                        placeholder="Seu nome completo"
                      />
                      {nameError && (
                        <p id="contact-name-error" className="text-xs font-medium text-red-600">
                          {nameError}
                        </p>
                      )}
                    </div>

                    {/* Email */}
                    <div className="space-y-1.5">
                      <label htmlFor="contact-email" className="text-sm font-bold uppercase tracking-wider text-slate-700">
                        Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                        aria-invalid={!!emailError}
                        aria-describedby={emailError ? 'contact-email-error' : undefined}
                        className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3.5 outline-none transition-colors focus:border-[#0F3A7D] focus:ring-2 focus:ring-[#0F3A7D]/10"
                        placeholder="seuemail@exemplo.com"
                        inputMode="email"
                      />
                      {emailError && (
                        <p id="contact-email-error" className="text-xs font-medium text-red-600">
                          {emailError}
                        </p>
                      )}
                    </div>

                    {/* Motivo */}
                    <div className="space-y-1.5">
                      <label htmlFor="contact-reason" className="text-sm font-bold uppercase tracking-wider text-slate-700">
                        Motivo
                      </label>
                      <select
                        id="contact-reason"
                        value={form.reason}
                        onChange={(e) =>
                          setForm((p) => ({ ...p, reason: e.target.value as ContactReason }))
                        }
                        className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3.5 outline-none transition-colors focus:border-[#0F3A7D] focus:ring-2 focus:ring-[#0F3A7D]/10"
                      >
                        <option value="Orçamento">Orçamento</option>
                        <option value="Suporte">Suporte</option>
                        <option value="Parceria">Parceria</option>
                        <option value="Outros">Outros</option>
                      </select>
                    </div>

                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-[#0F3A7D] hover:bg-[#0a2555] text-white font-bold rounded-xl shadow-lg py-7 transition-all duration-300 disabled:opacity-50"
                    >
                      {isSubmitting ? (
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      ) : (
                        <span className="inline-flex items-center gap-2">
                          Enviar Mensagem <Send className="w-5 h-5" />
                        </span>
                      )}
                    </Button>

                    {fallbackWhatsappUrl && (
                      <a
                        href={fallbackWhatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => trackLeadIntent('contact_form_fallback', selectedService || form.reason)}
                        data-umami-event="whatsapp_click"
                        data-umami-event-posicao="formulario_fallback"
                        className="flex items-center justify-center gap-2 w-full rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold py-3.5 transition-colors"
                      >
                        <MessageCircle className="w-5 h-5" />
                        Abrir WhatsApp agora
                      </a>
                    )}

                    <p className="text-xs text-center text-slate-400">
                      Sua solicitação será direcionada para nossa equipe comercial.
                    </p>
                  </form>
                </div>

                {/* LADO DIREITO (painel colorido com infos) */}
                <div className="p-8 sm:p-10 text-white bg-[#0F3A7D]">
                  <div className="h-full flex flex-col">
                    <div className="mb-10">
                      <h3 className="text-2xl sm:text-3xl font-display mb-3">Mercavejo</h3>
                      <p className="text-white/70">
                        Estamos prontos para elevar o nível do seu negócio.
                      </p>
                    </div>

                    <div className="space-y-5 flex-grow">
                      {/* Telefone */}
                      <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/10">
                        <div className="flex items-center justify-center h-12 w-12 rounded-xl bg-[#d4b67b] text-[#0F3A7D] shrink-0">
                          <Phone className="h-6 w-6" />
                        </div>
                        <div>
                          <div className="text-xs font-bold text-[#d4b67b] uppercase tracking-widest mb-1">Telefone</div>
                          <a href="tel:+5517996240418" className="text-lg font-medium hover:text-[#d4b67b] transition-colors">
                            (17) 99624-0418
                          </a>
                        </div>
                      </div>

                      {/* Email */}
                      <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/10">
                        <div className="flex items-center justify-center h-12 w-12 rounded-xl bg-[#d4b67b] text-[#0F3A7D] shrink-0">
                          <Mail className="h-6 w-6" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-xs font-bold text-[#d4b67b] uppercase tracking-widest mb-1">Email</div>
                          <a href="mailto:contato@mercavejo.com.br" className="text-lg font-medium hover:text-[#d4b67b] transition-colors truncate block">
                            contato@mercavejo.com.br
                          </a>
                        </div>
                      </div>

                      {/* Localização */}
                      <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/10">
                        <div className="flex items-center justify-center h-12 w-12 rounded-xl bg-[#d4b67b] text-[#0F3A7D] shrink-0">
                          <MapPin className="h-6 w-6" />
                        </div>
                        <div>
                          <div className="text-xs font-bold text-[#d4b67b] uppercase tracking-widest mb-1">Localização</div>
                          <div className="text-base font-medium leading-snug">Rua Teresina, 419 - Centro<br />Catanduva - SP · CEP 15800-300</div>
                        </div>
                      </div>
                    </div>

                    <div className="mt-10 pt-6 border-t border-white/10">
                      <a
                        href={whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => trackLeadIntent('contact_whatsapp_panel')}
                        data-umami-event="whatsapp_click"
                        data-umami-event-posicao="contato"
                        className="flex items-center justify-center gap-3 w-full py-4 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold transition-all shadow-lg"
                      >
                        <MessageCircle className="w-6 h-6" />
                        Conversar no WhatsApp
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
        </div>
      </div>
    </section>
  );
}
