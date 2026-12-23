const stats = [
  { value: '16+', label: 'Anos de mercado', hint: 'desde 2009' },
  { value: '21', label: 'Marcas atendidas', hint: 'em gestão contínua' },
  { value: '10', label: 'Sites entregues', hint: 'landing pages e e-commerce' },
  { value: '10', label: 'Podcasts no estúdio', hint: 'produzidos internamente' },
];

export default function Results() {
  return (
    <section id="results" className="bg-white py-16 text-[#0F3A7D] sm:py-24">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl text-[#0F3A7D] sm:text-4xl">
            Números que comprovam nosso trabalho
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-slate-600 sm:text-base">
            Da estratégia à execução, entregamos métricas reais.
          </p>
        </div>

        <div className="mx-auto mt-10 grid max-w-5xl grid-cols-2 divide-x divide-y divide-slate-200 border-y border-slate-200 sm:mt-12 sm:grid-cols-4 sm:divide-y-0">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col justify-center px-4 py-7 text-center sm:px-6 sm:py-10"
            >
              <div className="font-display text-4xl font-bold text-[#0F3A7D] sm:text-5xl">
                {stat.value}
              </div>
              <div className="mt-2 text-xs font-semibold text-slate-800 sm:text-sm">
                {stat.label}
              </div>
              <div className="mt-1 text-xs text-slate-500">{stat.hint}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
