import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Dr. Ricardo Almeida',
    initials: 'RA',
    role: 'Médico - Clínica Oftalmológica',
    content: 'A Mercavejo transformou completamente a presença digital da minha clínica. Em 3 meses triplicamos o número de agendamentos online.',
    rating: 5,
  },
  {
    id: 2,
    name: 'Marina Costa',
    initials: 'MC',
    role: 'Proprietária - Sublime Estética',
    content: 'Profissionais excepcionais! O trabalho de gestão de redes sociais aumentou nosso engajamento em 400%. Recomendo muito!',
    rating: 5,
  },
  {
    id: 3,
    name: 'Carlos Eduardo',
    initials: 'CE',
    role: 'Diretor - Rio Fibra Telecom',
    content: 'As campanhas de tráfego pago geraram um ROI incrível. A equipe é extremamente competente e atenciosa.',
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center sm:mb-14">
          <h2 className="mb-4 font-display text-4xl text-[#0F3A7D] sm:text-5xl">
            O Que Nossos Clientes Dizem
          </h2>
          <p className="mx-auto max-w-2xl text-base text-slate-600 sm:text-lg">
            Resultados reais de empresas que confiaram na Mercavejo para transformar seu marketing digital.
          </p>
        </div>

        <div className="grid gap-6 pt-4 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <article
              key={testimonial.id}
              className="relative flex flex-col rounded-2xl border border-slate-200 bg-slate-50/60 p-6 sm:p-8"
            >
              <div className="mb-5 flex items-center justify-between">
                <div className="flex gap-1" aria-label={`${testimonial.rating} estrelas`}>
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-[#d4b67b] text-[#d4b67b]" />
                  ))}
                </div>
                <Quote className="h-5 w-5 text-[#0F3A7D]/25" aria-hidden="true" />
              </div>

              <p className="mb-6 leading-relaxed text-slate-700">“{testimonial.content}”</p>

              <div className="mt-auto flex items-center gap-3.5 border-t border-slate-200 pt-4">
                <div
                  aria-hidden="true"
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#0F3A7D] text-sm font-bold text-white"
                >
                  {testimonial.initials}
                </div>
                <div className="min-w-0">
                  <div className="font-semibold text-[#0F3A7D]">{testimonial.name}</div>
                  <div className="text-sm text-slate-500">{testimonial.role}</div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
