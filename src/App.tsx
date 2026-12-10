import { useState } from 'react';
import { Expand, MapPin, Menu, X } from 'lucide-react';
import { ArchitecturalImage } from './components/ArchitecturalImage';
import { InterestButton } from './components/InterestButton';
import { LightboxSlide, PhotoLightboxModal } from './components/PhotoLightboxModal';
import {
  AMENITIES,
  AMENITY_IMAGES,
  GALLERY_PHOTOS,
  HERO_IMAGE,
  KEY_SPECS,
  PROXIMITY_METRICS,
  RESIDENCE_TYPOLOGIES,
  TESTIMONIALS,
} from './data/residences';

const ALL_LIGHTBOX_SLIDES: LightboxSlide[] = [
  {
    src: HERO_IMAGE.src,
    alt: HERO_IMAGE.alt,
    title: 'Fachada Vértice Jardins',
    caption: 'Concreto aparente, brises móveis de cedro e varandas com paisagismo integrado.',
  },
  ...GALLERY_PHOTOS.map((photo) => ({
    src: photo.src,
    alt: photo.alt,
    title: photo.title,
    caption: photo.caption,
  })),
  {
    src: AMENITY_IMAGES.pool.src,
    alt: AMENITY_IMAGES.pool.alt,
    title: 'Piscina Rooftop com Borda Infinita',
    caption: '16º pavimento · Vista permanente para a copa das árvores dos Jardins.',
  },
  {
    src: AMENITY_IMAGES.lobby.src,
    alt: AMENITY_IMAGES.lobby.alt,
    title: 'Lobby Pé-Direito Duplo',
    caption: 'Recepção em mármore travertino com controle de acesso 24 horas.',
  },
];

export default function App() {
  const [selectedTypologyId, setSelectedTypologyId] = useState(RESIDENCE_TYPOLOGIES[1].id);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const activeTypology =
    RESIDENCE_TYPOLOGIES.find((item) => item.id === selectedTypologyId) || RESIDENCE_TYPOLOGIES[0];

  const openLightboxBySrc = (src: string) => {
    const foundIndex = ALL_LIGHTBOX_SLIDES.findIndex((slide) => slide.src === src);
    setLightboxIndex(foundIndex >= 0 ? foundIndex : 0);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F9FA] text-[#111315]">
      {/* Top Bar Contract: 3 zones separated by gap-8 */}
      <header className="sticky top-0 z-40 bg-[#F8F9FA]/95 backdrop-blur-sm border-b border-[#E2E8F0]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-8">
          <a
            href="#projeto"
            className="font-display text-lg font-semibold tracking-tight text-[#111315] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F4C3A]"
          >
            Vértice Jardins
          </a>

          <nav
            aria-label="Navegação principal"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#475569]"
          >
            <a
              href="#projeto"
              className="hover:text-[#111315] hover:underline underline-offset-4 transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              O Projeto
            </a>
            <a
              href="#plantas"
              className="hover:text-[#111315] hover:underline underline-offset-4 transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              Plantas
            </a>
            <a
              href="#lazer"
              className="hover:text-[#111315] hover:underline underline-offset-4 transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              Lazer
            </a>
            <a
              href="#localizacao"
              className="hover:text-[#111315] hover:underline underline-offset-4 transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              Localização
            </a>
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <InterestButton variant="compact" className="hidden sm:inline-flex" />
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#CBD5E1] text-[#111315] hover:bg-[#ECEFF2] transition-colors duration-150"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden border-t border-[#E2E8F0] bg-[#F8F9FA] px-4 py-4">
            <nav className="flex flex-col gap-3 text-sm font-medium text-[#334155]">
              <a
                href="#projeto"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 hover:text-[#111315]"
              >
                O Projeto
              </a>
              <a
                href="#plantas"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 hover:text-[#111315]"
              >
                Plantas
              </a>
              <a
                href="#lazer"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 hover:text-[#111315]"
              >
                Lazer
              </a>
              <a
                href="#localizacao"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 hover:text-[#111315]"
              >
                Localização
              </a>
              <div className="pt-2">
                <InterestButton variant="primary" className="w-full" />
              </div>
            </nav>
          </div>
        )}
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section id="projeto" className="relative bg-[#111315] text-white overflow-hidden">
          <div className="relative min-h-[540px] lg:min-h-[660px] flex items-end">
            <ArchitecturalImage
              src={HERO_IMAGE.src}
              alt={HERO_IMAGE.alt}
              fallbackTitle="Vértice Jardins · Fachada"
              priority
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#0B0D0E]/92 via-[#0B0D0E]/55 to-[#0B0D0E]/20"
            />

            <div className="relative z-10 w-full max-w-[1200px] mx-auto px-4 sm:px-8 pt-24 pb-12 sm:pb-16">
              <div className="max-w-3xl">
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm text-white/80 mb-4 tracking-wide">
                  <span>Rua Haddock Lobo, 1420</span>
                  <span aria-hidden="true">·</span>
                  <span>Jardins, São Paulo</span>
                  <span aria-hidden="true">·</span>
                  <span>Lançamento Exclusivo</span>
                </div>

                <h1 className="font-display text-[clamp(2.25rem,4.2vw,3.75rem)] font-semibold leading-[1.08] tracking-tight text-white [text-wrap:balance] mb-5">
                  Arquitetura silenciosa e varandas amplas no coração dos Jardins.
                </h1>

                <p className="text-base sm:text-lg text-white/85 leading-relaxed max-w-2xl mb-8">
                  Apartamentos contemporâneos de 92 m² a 184 m² com terraço gourmet nivelado,
                  ventilação cruzada e brises móveis em cedro natural.
                </p>

                <div className="flex flex-wrap items-center gap-4">
                  <InterestButton variant="primary" />
                  <a
                    href="#plantas"
                    className="inline-flex items-center justify-center px-5 py-3 min-h-[44px] rounded-lg border border-white/30 text-sm font-medium text-white hover:bg-white/10 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-white"
                  >
                    Explorar plantas
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* 4-Column Specification Strip below Hero */}
          <div className="border-t border-white/12 bg-[#111315]">
            <div className="max-w-[1200px] mx-auto px-4 sm:px-8">
              <div className="grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
                {KEY_SPECS.map((spec) => (
                  <div key={spec.label} className="py-6 sm:px-6 first:pl-0 last:pr-0">
                    <p className="font-display text-xl sm:text-2xl font-semibold text-white tabular-nums tracking-tight">
                      {spec.value}
                    </p>
                    <p className="text-xs sm:text-sm text-white/65 mt-1">{spec.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Interactive Typologies & Interiors Showcase */}
        <section id="plantas" className="py-16 sm:py-24 border-b border-[#E2E8F0] bg-[#FFFFFF]">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
              <div className="max-w-2xl">
                <p className="text-xs font-medium text-[#0F4C3A] tracking-wide mb-2">
                  Plantas e Tipologias
                </p>
                <h2 className="font-display text-2xl sm:text-4xl font-semibold tracking-tight text-[#111315] [text-wrap:balance]">
                  Três configurações pensadas para luz natural e flexibilidade estrutural.
                </h2>
              </div>

              {/* Segmented Interactive Filter Control */}
              <div
                role="tablist"
                aria-label="Selecionar tipologia de apartamento"
                className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#F1F3F5] border border-[#E2E8F0] rounded-lg self-start lg:self-auto"
              >
                {RESIDENCE_TYPOLOGIES.map((typology) => {
                  const isActive = typology.id === activeTypology.id;
                  return (
                    <button
                      key={typology.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSelectedTypologyId(typology.id)}
                      className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[40px] ${
                        isActive
                          ? 'bg-white text-[#111315] shadow-xs'
                          : 'text-[#475569] hover:text-[#111315]'
                      }`}
                    >
                      {typology.tabLabel}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Typology Split */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch mb-16">
              <div className="lg:col-span-7 relative group rounded-xl overflow-hidden border border-[#E2E8F0] bg-[#F1F3F5] min-h-[300px] sm:min-h-[420px]">
                <ArchitecturalImage
                  src={activeTypology.image}
                  alt={activeTypology.imageAlt}
                  fallbackTitle={activeTypology.title}
                  className="w-full h-full object-cover lg:absolute lg:inset-0"
                />
                <button
                  type="button"
                  onClick={() => openLightboxBySrc(activeTypology.image)}
                  aria-label={`Ampliar foto de ${activeTypology.title}`}
                  className="absolute bottom-4 right-4 inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#111315]/80 text-white text-xs font-medium backdrop-blur-xs hover:bg-[#111315] transition-colors duration-150"
                >
                  <Expand className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Ampliar imagem</span>
                </button>
              </div>

              <div className="lg:col-span-5 flex flex-col justify-between bg-[#F8F9FA] border border-[#E2E8F0] rounded-xl p-6 sm:p-8">
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#475569] mb-3">
                    <span>{activeTypology.sunOrientation}</span>
                  </div>

                  <h3 className="font-display text-2xl font-semibold text-[#111315] tracking-tight mb-3">
                    {activeTypology.title}
                  </h3>

                  <p className="text-sm sm:text-base text-[#475569] leading-relaxed mb-6">
                    {activeTypology.summary}
                  </p>

                  <dl className="grid grid-cols-2 gap-4 py-5 border-y border-[#E2E8F0] mb-6">
                    <div>
                      <dt className="text-xs text-[#64748B]">Área privativa</dt>
                      <dd className="font-display text-lg font-semibold text-[#111315] tabular-nums mt-0.5">
                        {activeTypology.area}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#64748B]">Configuração</dt>
                      <dd className="font-display text-lg font-semibold text-[#111315] tabular-nums mt-0.5">
                        {activeTypology.suites}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#64748B]">Garagem</dt>
                      <dd className="text-sm font-medium text-[#111315] mt-0.5">
                        {activeTypology.parking}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#64748B]">Valor de referência</dt>
                      <dd className="font-display text-lg font-semibold text-[#0F4C3A] tabular-nums mt-0.5">
                        {activeTypology.startingPrice}
                      </dd>
                    </div>
                  </dl>

                  <ul className="space-y-2.5 text-sm text-[#334155] mb-8">
                    {activeTypology.highlights.map((highlight, index) => (
                      <li key={highlight} className="flex items-start gap-3">
                        <span className="font-display text-xs font-semibold text-[#0F4C3A] tabular-nums pt-0.5">
                          0{index + 1}.
                        </span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-2">
                  <InterestButton variant="primary" className="w-full" />
                </div>
              </div>
            </div>

            {/* Asymmetric Interior Photo Bento Gallery */}
            <div>
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
                <div>
                  <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#111315] tracking-tight">
                    Acabamentos e interiores decorados
                  </h3>
                  <p className="text-sm text-[#475569] mt-1">
                    Clique em qualquer fotografia para inspecionar os detalhes construtivos em alta definição.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                {GALLERY_PHOTOS.map((photo) => {
                  const colSpanClass =
                    photo.aspect === 'wide' ? 'md:col-span-6' : 'md:col-span-3';
                  return (
                    <button
                      key={photo.id}
                      type="button"
                      onClick={() => openLightboxBySrc(photo.src)}
                      className={`${colSpanClass} group text-left rounded-xl overflow-hidden border border-[#E2E8F0] bg-[#F8F9FA] transition-colors duration-150 hover:border-[#94A3B8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F4C3A]`}
                    >
                      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#E2E8F0]">
                        <ArchitecturalImage
                          src={photo.src}
                          alt={photo.alt}
                          fallbackTitle={photo.title}
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                      </div>
                      <div className="p-5">
                        <div className="flex items-center justify-between gap-2 text-xs text-[#64748B] mb-1.5">
                          <span>{photo.dimensions}</span>
                          <Expand className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 transition-opacity" aria-hidden="true" />
                        </div>
                        <p className="font-display text-base font-semibold text-[#111315] mb-1">
                          {photo.title}
                        </p>
                        <p className="text-sm text-[#475569] leading-relaxed">
                          {photo.caption}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Amenities & Architecture Program */}
        <section id="lazer" className="py-16 sm:py-24 bg-[#F8F9FA] border-b border-[#E2E8F0]">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-8">
            <div className="max-w-2xl mb-12">
              <p className="text-xs font-medium text-[#0F4C3A] tracking-wide mb-2">
                Lazer e Áreas Comuns
              </p>
              <h2 className="font-display text-2xl sm:text-4xl font-semibold tracking-tight text-[#111315] [text-wrap:balance]">
                Áreas sociais equipadas com o rigor de um hotel boutique.
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
              {/* Visual Column */}
              <div className="lg:col-span-7 flex flex-col gap-6">
                <button
                  type="button"
                  onClick={() => openLightboxBySrc(AMENITY_IMAGES.pool.src)}
                  className="group relative text-left rounded-xl overflow-hidden border border-[#E2E8F0] bg-[#111315] aspect-[16/9]"
                >
                  <ArchitecturalImage
                    src={AMENITY_IMAGES.pool.src}
                    alt={AMENITY_IMAGES.pool.alt}
                    fallbackTitle="Piscina Rooftop com Borda Infinita"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent"
                  />
                  <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6 flex items-end justify-between gap-4">
                    <div>
                      <p className="font-display text-lg font-semibold text-white">
                        Piscina Rooftop com Borda Infinita
                      </p>
                      <p className="text-xs sm:text-sm text-white/80 mt-0.5">
                        16º pavimento · Raia aquecida e deck em cumaru
                      </p>
                    </div>
                    <Expand className="w-4 h-4 text-white/80 shrink-0" aria-hidden="true" />
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => openLightboxBySrc(AMENITY_IMAGES.lobby.src)}
                  className="group relative text-left rounded-xl overflow-hidden border border-[#E2E8F0] bg-[#111315] aspect-[16/10] sm:aspect-[16/9]"
                >
                  <ArchitecturalImage
                    src={AMENITY_IMAGES.lobby.src}
                    alt={AMENITY_IMAGES.lobby.alt}
                    fallbackTitle="Lobby Pé-Direito Duplo"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent"
                  />
                  <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6 flex items-end justify-between gap-4">
                    <div>
                      <p className="font-display text-lg font-semibold text-white">
                        Lobby Pé-Direito Duplo e Concierge
                      </p>
                      <p className="text-xs sm:text-sm text-white/80 mt-0.5">
                        Concreto aparente, ripado em carvalho e portaria blindada
                      </p>
                    </div>
                    <Expand className="w-4 h-4 text-white/80 shrink-0" aria-hidden="true" />
                  </div>
                </button>
              </div>

              {/* Numbered Editorial Amenities List */}
              <div className="lg:col-span-5 flex flex-col justify-between">
                <div className="divide-y divide-[#E2E8F0] border-t border-b border-[#E2E8F0]">
                  {AMENITIES.map((item) => (
                    <div key={item.number} className="py-6">
                      <div className="flex items-baseline justify-between gap-4 mb-2">
                        <h3 className="font-display text-lg font-semibold text-[#111315]">
                          <span className="text-[#0F4C3A] tabular-nums mr-2">{item.number}</span>
                          {item.title}
                        </h3>
                      </div>
                      <p className="text-xs text-[#64748B] mb-2">{item.areaInfo}</p>
                      <p className="text-sm text-[#475569] leading-relaxed">{item.description}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-8 p-6 bg-white border border-[#E2E8F0] rounded-xl">
                  <p className="font-display text-base font-semibold text-[#111315] mb-1.5">
                    Receba o book completo de acabamentos
                  </p>
                  <p className="text-sm text-[#475569] mb-5">
                    Consulte a disponibilidade atualizada de andares e condições diretas com a incorporadora.
                  </p>
                  <InterestButton variant="primary" className="w-full" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Location & Social Proof */}
        <section id="localizacao" className="py-16 sm:py-24 bg-[#FFFFFF]">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
              <div className="lg:col-span-5">
                <p className="text-xs font-medium text-[#0F4C3A] tracking-wide mb-2">
                  Localização Privilegiada
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#111315] [text-wrap:balance] mb-4">
                  Mobilidade a pé entre ruas arborizadas e gastronomia autoral.
                </h2>
                <p className="text-sm sm:text-base text-[#475569] leading-relaxed mb-6">
                  Situado no quadrilátero mais valorizado dos Jardins, com acesso rápido à Estação
                  Oscar Freire, Parque Ibirapuera e serviços essenciais a poucos passos.
                </p>
                <div className="flex items-center gap-2 text-sm font-medium text-[#111315]">
                  <MapPin className="w-4 h-4 text-[#0F4C3A] shrink-0" aria-hidden="true" />
                  <span>Rua Haddock Lobo, 1420 · Jardins, São Paulo</span>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
                  {PROXIMITY_METRICS.map((metric) => (
                    <div
                      key={metric.place}
                      className="p-5 rounded-xl border border-[#E2E8F0] bg-[#F8F9FA]"
                    >
                      <div className="flex items-baseline justify-between gap-2 mb-1">
                        <span className="font-display text-2xl font-semibold text-[#111315] tabular-nums">
                          {metric.distance}
                        </span>
                        <span className="text-xs text-[#64748B]">{metric.category}</span>
                      </div>
                      <p className="text-sm font-medium text-[#334155]">{metric.place}</p>
                    </div>
                  ))}
                </div>

                {/* Attributable Proof Statements */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-[#E2E8F0]">
                  {TESTIMONIALS.map((item) => (
                    <blockquote key={item.author} className="space-y-3">
                      <p className="text-sm text-[#334155] leading-relaxed">“{item.quote}”</p>
                      <footer className="text-xs text-[#64748B]">
                        <span className="font-semibold text-[#111315] block">{item.author}</span>
                        <span>{item.role}</span>
                      </footer>
                    </blockquote>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Final Conversion CTA Section */}
        <section className="py-16 sm:py-24 bg-[#111315] text-white">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-8">
            <div className="max-w-3xl mx-auto text-center">
              <p className="text-xs font-medium text-white/70 tracking-wide mb-3">
                Atendimento Direto com a Incorporadora
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-white [text-wrap:balance] mb-5">
                Garanta prioridade na escolha da unidade e tabela de lançamento.
              </h2>
              <p className="text-base sm:text-lg text-white/75 leading-relaxed mb-8 max-w-2xl mx-auto">
                Preencha seus dados no formulário oficial para receber plantas em PDF, fluxo de
                pagamento personalizado e agendar visita ao decorado.
              </p>
              <InterestButton variant="light" />
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Footer */}
      <footer className="bg-[#0B0D0E] text-white/70 border-t border-white/10 py-10">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <p className="font-display text-base font-semibold text-white">Vértice Jardins</p>
            <p className="text-xs text-white/55 mt-1">
              Rua Haddock Lobo, 1420 · Jardins, São Paulo · Incorporação registrada conforme Lei 4.591/64
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-6 text-xs text-white/65">
            <a href="#projeto" className="hover:text-white transition-colors">
              O Projeto
            </a>
            <a href="#plantas" className="hover:text-white transition-colors">
              Plantas
            </a>
            <a href="#lazer" className="hover:text-white transition-colors">
              Lazer
            </a>
            <a href="#localizacao" className="hover:text-white transition-colors">
              Localização
            </a>
          </div>
        </div>
      </footer>

      <PhotoLightboxModal
        slides={ALL_LIGHTBOX_SLIDES}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onSelectIndex={(index) => setLightboxIndex(index)}
      />
    </div>
  );
}
