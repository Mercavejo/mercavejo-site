const clients = [
  { name: 'Exonline', logo: '/images/web/logo-exonline.webp', isWhite: true },
  { name: 'Fidelidade', logo: '/images/web/logo-fidelidade.webp', isWhite: false },
  { name: 'Óptica Brasil', logo: '/images/web/logo-optica.webp', isWhite: true },
  { name: 'Luciana', logo: '/images/web/logo-luciana.webp', isWhite: false },
  { name: 'Rio Fibra', logo: '/images/web/logo-riofibra.webp', isWhite: true },
  { name: 'Netflex', logo: '/images/web/logo-netflex.webp', isWhite: true },
  { name: 'Açougue Scoz', logo: '/images/web/logo-scoz.webp', isWhite: false },
  { name: 'Vox FM', logo: '/images/web/logo-voxfm.webp', isWhite: false },
];

export default function Clients() {
  return (
    <section className="border-y border-slate-200 bg-slate-50 py-12 sm:py-14">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="mb-8 text-center text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
          Empresas que confiam na Mercavejo
        </p>

        <div className="grid grid-cols-2 items-center gap-6 sm:grid-cols-4 lg:grid-cols-8">
          {clients.map((client) => (
            <div
              key={client.name}
              className="flex h-14 items-center justify-center rounded-lg bg-white px-3 py-2 ring-1 ring-slate-200/70 transition-colors duration-200 hover:ring-slate-300"
            >
              <img
                src={client.logo}
                alt={client.name}
                loading="lazy"
                className={`max-h-9 max-w-full object-contain opacity-80 transition-all duration-200 hover:opacity-100 ${
                  client.isWhite ? 'brightness-0' : 'grayscale hover:grayscale-0'
                }`}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
