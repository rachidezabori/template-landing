"use client";
import { useState } from "react";
import content from "../content.json";

function CheckIcon() {
  return (
    <svg className="h-5 w-5 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
  );
}
function HeroVariantA({ content }) {
  // Ton hero actuel (photo de fond + overlay). On garde le style premium.
  return (
    <section
      className="relative min-h-[85vh] overflow-hidden px-6 lg:px-8 flex items-center"
      style={{
        backgroundImage: content.hero.backgroundImage
          ? `linear-gradient(90deg, rgba(2,6,23,0.92) 0%, rgba(2,6,23,0.82) 55%, rgba(2,6,23,0.55) 100%), url(${content.hero.backgroundImage})`
          : `linear-gradient(90deg, rgba(2,6,23,0.92) 0%, rgba(2,6,23,0.82) 55%, rgba(2,6,23,0.55) 100%)`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute inset-0 -z-10 opacity-30">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/30" />
      </div>

      <div className="relative mx-auto w-full max-w-7xl py-20 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/10 px-4 py-2 text-sm font-medium text-blue-200 backdrop-blur-sm">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex h-2 w-2 rounded-full bg-blue-500"></span>
              </span>
              {content.hero.badge}
            </div>

            <h1 className="mt-6 font-display text-5xl font-bold leading-tight tracking-tight text-white drop-shadow-[0_8px_24px_rgba(0,0,0,0.45)] lg:text-7xl">
              {content.hero.title}
            </h1>

            <p className="mt-6 text-lg leading-relaxed text-blue-100 drop-shadow-[0_6px_18px_rgba(0,0,0,0.35)] lg:text-xl">
              {content.hero.subtitle}
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
              <a
                href="#contact"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-4 text-base font-semibold text-slate-900 shadow-2xl transition-all hover:scale-105 hover:bg-blue-50"
              >
                {content.hero.cta}
                <svg
                  className="h-5 w-5 transition-transform group-hover:translate-x-1"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </a>

              <div className="flex items-center gap-2 text-sm text-blue-200">
                <svg
                  className="h-5 w-5 text-blue-400"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
                {content.hero.responseTime}
              </div>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-4">
              <div className="group rounded-2xl border border-white/20 bg-white/10 p-5 backdrop-blur-md transition-all hover:bg-white/20">
                <div className="font-display text-lg font-bold text-white">
                  {content.hero.guaranteeTitle}
                </div>
                <div className="mt-1 text-sm text-blue-200">
                  {content.hero.guaranteeSubtitle}
                </div>
              </div>
              <div className="group rounded-2xl border border-white/20 bg-white/10 p-5 backdrop-blur-md transition-all hover:bg-white/20">
                <div className="font-display text-lg font-bold text-white">
                  {content.hero.speedTitle}
                </div>
                <div className="mt-1 text-sm text-blue-200">
                  {content.hero.speedSubtitle}
                </div>
              </div>
            </div>
          </div>

          <div className="relative lg:pl-8">
            <div className="relative rounded-3xl border border-white/20 bg-white/10 p-8 shadow-2xl backdrop-blur-xl">
              <div className="absolute -top-3 -right-3 h-24 w-24 rounded-full bg-blue-500 opacity-20 blur-2xl" />
              <div className="font-display text-lg font-bold text-white">
                {content.hero.benefits.title}
              </div>
              <div className="mt-6 space-y-4">
                {content.hero.benefits.items.map((benefit, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="mt-0.5 rounded-lg bg-blue-500/20 p-1">
                      <svg
                        className="h-5 w-5 text-blue-300"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2.5}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    </div>
                    <p className="flex-1 text-sm leading-relaxed text-blue-100">
                      {benefit}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function HeroVariantB({ content }) {
  // Variante "clair / airy" : fond photo + overlay plus léger + carte blanche
  return (
    <section className="relative overflow-hidden px-6 py-20 lg:px-8 lg:py-28">
      <div className="absolute inset-0 -z-10">
        <img
          src={content.hero.backgroundImage}
          alt=""
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-white/70" />
        <div className="absolute inset-0 bg-gradient-to-b from-white/60 via-white/75 to-white" />
      </div>

      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/70 px-4 py-2 text-sm font-medium text-blue-700 backdrop-blur">
              <span className="h-2 w-2 rounded-full bg-blue-600" />
              {content.hero.badge}
            </div>

            <h1 className="mt-6 font-display text-5xl font-bold tracking-tight text-slate-900 lg:text-6xl">
              {content.hero.title}
            </h1>

            <p className="mt-5 text-lg leading-relaxed text-slate-700">
              {content.hero.subtitle}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-full bg-blue-600 px-7 py-3.5 font-semibold text-white shadow-lg shadow-blue-600/30 hover:bg-blue-700"
              >
                {content.hero.cta}
              </a>
              <div className="text-sm text-slate-600">
                {content.hero.responseTime}
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white/80 p-8 shadow-2xl backdrop-blur">
            <div className="font-display text-lg font-bold text-slate-900">
              {content.hero.benefits.title}
            </div>
            <div className="mt-6 space-y-4">
              {content.hero.benefits.items.map((benefit, i) => (
                <div key={i} className="flex items-start gap-3">
                  <CheckIcon />
                  <p className="text-slate-700">{benefit}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="rounded-2xl border border-slate-200 bg-white p-4">
                <div className="font-display font-bold text-slate-900">
                  {content.hero.guaranteeTitle}
                </div>
                <div className="text-sm text-slate-600">
                  {content.hero.guaranteeSubtitle}
                </div>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-4">
                <div className="font-display font-bold text-slate-900">
                  {content.hero.speedTitle}
                </div>
                <div className="text-sm text-slate-600">
                  {content.hero.speedSubtitle}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function HeroVariantC({ content }) {
  // Variante "simple + direct" : pas de photo, focus conversion
  return (
    <section className="px-6 py-16 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="rounded-3xl border border-slate-200 bg-white p-10 shadow-xl lg:p-14">
          <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">
            {content.hero.badge}
          </div>

          <div className="mt-6 grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <h1 className="font-display text-5xl font-bold tracking-tight text-slate-900 lg:text-6xl">
                {content.hero.title}
              </h1>
              <p className="mt-4 text-lg leading-relaxed text-slate-600">
                {content.hero.subtitle}
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center rounded-full bg-blue-600 px-7 py-3.5 font-semibold text-white shadow-lg shadow-blue-600/30 hover:bg-blue-700"
                >
                  {content.hero.cta}
                </a>
                <div className="text-sm text-slate-500">
                  {content.hero.responseTime}
                </div>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-4">
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                  <div className="font-display font-bold text-slate-900">
                    {content.hero.guaranteeTitle}
                  </div>
                  <div className="text-sm text-slate-600">
                    {content.hero.guaranteeSubtitle}
                  </div>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                  <div className="font-display font-bold text-slate-900">
                    {content.hero.speedTitle}
                  </div>
                  <div className="text-sm text-slate-600">
                    {content.hero.speedSubtitle}
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-3xl bg-slate-50 p-8">
              <div className="font-display text-lg font-bold text-slate-900">
                {content.hero.benefits.title}
              </div>
              <div className="mt-6 space-y-4">
                {content.hero.benefits.items.map((benefit, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <CheckIcon />
                    <p className="text-slate-700">{benefit}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function HeroSwitch({ variant, content }) {
  if (variant === "B") return <HeroVariantB content={content} />;
  if (variant === "C") return <HeroVariantC content={content} />;
  return <HeroVariantA content={content} />;
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);  const variant = content.layoutVariant || "A";

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-slate-50">
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Sora:wght@400;600;700;800&family=DM+Sans:wght@400;500;700&display=swap');
        
        * {
          font-family: 'DM Sans', -apple-system, sans-serif;
        }
        
        h1, h2, h3, .font-display {
          font-family: 'Sora', -apple-system, sans-serif;
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(-20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        .animate-fade-in-up {
          animation: fadeInUp 0.8s ease-out forwards;
        }

        .animate-slide-in-right {
          animation: slideInRight 0.6s ease-out forwards;
        }

        .animate-scale-in {
          animation: scaleIn 0.6s ease-out forwards;
        }

        .delay-100 {
          animation-delay: 0.1s;
        }

        .delay-200 {
          animation-delay: 0.2s;
        }

        .delay-300 {
          animation-delay: 0.3s;
        }
      `}</style>

      {/* Header premium fixe */}
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/20 bg-white/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
          <div className="flex items-center gap-3">
            {content.business.logo ? (
              <img src={content.business.logo} alt={content.business.name} className="h-9" />
            ) : (
              <div className="flex flex-col leading-tight">
                <span className="font-display text-lg font-bold tracking-tight text-slate-900">{content.business.name}</span>
                <span className="text-xs font-medium text-slate-500">{content.business.location}</span>
              </div>
            )}
          </div>

          <nav className="hidden lg:flex items-center gap-8">
            {content.nav.items.map((item, i) => (
              <a key={i} href={item.href} className="text-sm font-medium text-slate-700 transition-colors hover:text-slate-900">
                {item.label}
              </a>
            ))}
            <a href={content.nav.ctaHref} className="rounded-full bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/30 transition-all hover:bg-blue-700 hover:shadow-xl hover:shadow-blue-600/40">
              {content.nav.ctaLabel}
            </a>
          </nav>

          <button onClick={() => setMenuOpen(!menuOpen)} className="lg:hidden flex flex-col gap-1.5 p-2" aria-label="Menu">
            <span className={`h-0.5 w-6 bg-slate-900 transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
            <span className={`h-0.5 w-6 bg-slate-900 transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`} />
            <span className={`h-0.5 w-6 bg-slate-900 transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
          </button>
        </div>

        {menuOpen && (
          <div className="lg:hidden border-t border-white/20 bg-white/95 backdrop-blur-xl">
            <nav className="flex flex-col px-6 py-4">
              {content.nav.items.map((item, i) => (
                <a key={i} href={item.href} onClick={() => setMenuOpen(false)} className="py-3 text-sm font-medium text-slate-700 transition-colors hover:text-slate-900">
                  {item.label}
                </a>
              ))}
              <a href={content.nav.ctaHref} onClick={() => setMenuOpen(false)} className="mt-3 rounded-full bg-blue-600 px-5 py-3 text-center text-sm font-semibold text-white shadow-lg">
                {content.nav.ctaLabel}
              </a>
            </nav>
          </div>
        )}
      </header>

      <div className="h-20" />

      <HeroSwitch variant={content.layoutVariant || "A"} content={content} />


      {/* À propos premium */}
      <section id="about" className="scroll-mt-20 px-6 py-20 lg:px-8 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <h2 className="font-display text-4xl font-bold tracking-tight text-slate-900 lg:text-5xl">{content.about.title}</h2>
          </div>

          <div className="mt-16 grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div className="space-y-6">
              {content.about.paragraphs.map((p, i) => (
                <p key={i} className="text-lg leading-relaxed text-slate-600">{p}</p>
              ))}
            </div>

            <div className="space-y-6">
              {content.about.image && (
                <div className="overflow-hidden rounded-3xl">
                  <img src={content.about.image} alt={content.about.title} className="h-full w-full object-cover shadow-2xl transition-transform hover:scale-105" />
                </div>
              )}
              {content.about.bullets && (
                <div className="space-y-3">
                  {content.about.bullets.map((bullet, i) => (
                    <div key={i} className="flex items-start gap-3 rounded-xl border border-slate-200/60 bg-white/60 p-4 backdrop-blur-sm">
                      <div className="mt-0.5 rounded-lg bg-blue-50 p-1">
                        <CheckIcon />
                      </div>
                      <span className="text-sm font-medium text-slate-700">{bullet}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Réalisations modernes */}
      <section id="projects" className="scroll-mt-20 bg-slate-900 px-6 py-20 lg:px-8 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <h2 className="font-display text-4xl font-bold tracking-tight text-white lg:text-5xl">{content.projects.title}</h2>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {content.projects.items.map((project, i) => (
              <div key={i} className="group relative overflow-hidden rounded-3xl bg-slate-800/50 backdrop-blur-sm transition-all hover:scale-105">
                {project.image && (
                  <div className="aspect-[4/3] overflow-hidden">
                    <img src={project.image} alt={project.title} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" />
                  </div>
                )}
                <div className="p-6">
                  <h3 className="font-display text-xl font-bold text-white">{project.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">{project.description}</p>
                  {project.location && (
                    <div className="mt-4 flex items-center gap-2 text-xs text-slate-400">
                      <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                      </svg>
                      {project.location}
                    </div>
                  )}
                  {project.result && (
                    <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-blue-500/20 px-3 py-1 text-xs font-semibold text-blue-300">
                      {project.result}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services modernes */}
      <section id="services" className="scroll-mt-20 px-6 py-20 lg:px-8 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <h2 className="font-display text-4xl font-bold tracking-tight text-slate-900 lg:text-5xl">{content.services.title}</h2>
            <p className="mt-4 text-lg text-slate-600">{content.services.subtitle}</p>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {content.services.items.map((service, i) => (
              <div key={i} className="group relative overflow-hidden rounded-3xl border border-slate-200/60 bg-gradient-to-br from-white to-slate-50/50 p-8 shadow-lg transition-all hover:border-blue-200 hover:shadow-2xl">
                <div className="absolute -right-4 -top-4 h-24 w-24 rounded-full bg-gradient-to-br from-blue-100 to-blue-200 opacity-0 blur-2xl transition-opacity group-hover:opacity-100" />
                <div className="relative">
                  <h3 className="font-display text-2xl font-bold text-slate-900">{service.title}</h3>
                  <p className="mt-4 leading-relaxed text-slate-600">{service.description}</p>
                  <div className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-blue-600">
                    <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />
                    {content.services.ctaLabel}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust ultra-moderne */}
      <section className="px-6 py-20 lg:px-8 lg:py-28">
        <div className="mx-auto max-w-5xl">
          <div className="relative overflow-hidden rounded-3xl border border-slate-200/60 bg-gradient-to-br from-white via-blue-50/30 to-white p-10 shadow-2xl lg:p-16">
            <div className="absolute -top-10 -right-10 h-40 w-40 rounded-full bg-gradient-to-br from-blue-200 to-blue-300 opacity-30 blur-3xl" />
            <h2 className="relative text-center font-display text-3xl font-bold tracking-tight text-slate-900 lg:text-4xl">{content.trust.title}</h2>
            <div className="relative mt-12 grid gap-4 md:grid-cols-2 lg:gap-6">
              {content.trust.points.map((point, i) => (
                <div key={i} className="flex items-start gap-3 rounded-2xl border border-slate-200/60 bg-white/80 p-5 backdrop-blur-sm">
                  <div className="mt-0.5 rounded-lg bg-blue-50 p-1">
                    <CheckIcon />
                  </div>
                  <div className="text-sm font-medium text-slate-700">{point}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Témoignages premium */}
      <section id="testimonials" className="scroll-mt-20 bg-gradient-to-b from-slate-50 to-white px-6 py-20 lg:px-8 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <h2 className="font-display text-4xl font-bold tracking-tight text-slate-900 lg:text-5xl">{content.testimonials.title}</h2>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {content.testimonials.items.map((testimonial, i) => (
              <div key={i} className="group rounded-3xl border border-slate-200/60 bg-white p-8 shadow-lg transition-all hover:shadow-2xl">
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="h-5 w-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="mt-6 leading-relaxed text-slate-700">{testimonial.text}</p>
                <div className="mt-6 flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-blue-700 font-display text-lg font-bold text-white shadow-lg">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-semibold text-slate-900">{testimonial.name}</div>
                    <div className="text-sm text-slate-500">{testimonial.location}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ moderne */}
      <section id="faq" className="scroll-mt-20 px-6 py-20 lg:px-8 lg:py-28">
        <div className="mx-auto max-w-4xl">
          <div className="text-center">
            <h2 className="font-display text-4xl font-bold tracking-tight text-slate-900 lg:text-5xl">{content.faq.title}</h2>
          </div>

          <div className="mt-16 space-y-4">
            {content.faq.items.map((item, i) => (
              <div key={i} className="group rounded-2xl border border-slate-200/60 bg-white p-6 shadow-sm transition-all hover:border-blue-200 hover:shadow-lg lg:p-8">
                <h3 className="font-display text-lg font-bold text-slate-900">{item.question}</h3>
                <p className="mt-3 leading-relaxed text-slate-600">{item.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA final spectaculaire */}
      <section className="px-6 py-20 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 px-10 py-16 text-center shadow-2xl lg:px-16 lg:py-20">
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDM0djItaDJ2LTJoLTJ6bTAgNHYyaC0ydjJoMnYtMmgydi0yaC0yem0tMiAydi0ySDMydjJoMnptMC0xMHYyaDJ2LTJoLTJ6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-50" />
            <div className="relative">
              <h2 className="font-display text-4xl font-bold tracking-tight text-white lg:text-5xl">{content.finalCta.title}</h2>
              <p className="mx-auto mt-6 max-w-2xl text-lg text-blue-100">{content.finalCta.subtitle}</p>
              <div className="mt-10">
                <a href="#contact" className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 font-semibold text-slate-900 shadow-2xl transition-all hover:scale-105 hover:bg-blue-50">
                  {content.finalCta.button}
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer + Contact premium */}
      <footer id="contact" className="scroll-mt-20 border-t border-slate-200 bg-slate-50 px-6 py-16 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <h3 className="font-display text-2xl font-bold text-slate-900">{content.business.name}</h3>
              <p className="mt-3 text-slate-600">{content.business.activity} • {content.business.location}</p>
              
              <div className="mt-8 space-y-4">
                <a href={`tel:${content.contact.phone}`} className="flex items-center gap-3 text-slate-700 transition-colors hover:text-blue-600">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100">
                    <svg className="h-5 w-5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-xs font-medium text-slate-500">{content.contact.phoneLabel}</div>
                    <div className="font-semibold">{content.contact.phone}</div>
                  </div>
                </a>

                <a href={`mailto:${content.contact.email}`} className="flex items-center gap-3 text-slate-700 transition-colors hover:text-blue-600">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100">
                    <svg className="h-5 w-5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-xs font-medium text-slate-500">{content.contact.emailLabel}</div>
                    <div className="font-semibold">{content.contact.email}</div>
                  </div>
                </a> 
                {content.contact.whatsapp && (
  <a
    href={`https://wa.me/${(content.contact.whatsapp || "").replace(/\D/g, "")}`}
    className="flex items-center gap-3 text-slate-700 transition-colors hover:text-blue-600"
    target="_blank"
    rel="noreferrer"
  >
    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100">
      <svg className="h-5 w-5 text-blue-600" fill="currentColor" viewBox="0 0 24 24">
        <path d="M20.52 3.48A11.91 11.91 0 0 0 12.03 0C5.42 0 .06 5.36.06 11.97c0 2.1.55 4.15 1.6 5.96L0 24l6.23-1.63a11.9 11.9 0 0 0 5.8 1.48h.01c6.61 0 11.97-5.36 11.97-11.97 0-3.2-1.25-6.2-3.49-8.4ZM12.04 21.8h-.01a9.88 9.88 0 0 1-5.03-1.38l-.36-.22-3.7.97.99-3.6-.24-.37a9.83 9.83 0 0 1-1.5-5.23c0-5.43 4.42-9.85 9.86-9.85 2.63 0 5.1 1.03 6.96 2.89a9.79 9.79 0 0 1 2.89 6.95c0 5.43-4.42 9.84-9.86 9.84Z" />
      </svg>
    </div>

    <div>
      <div className="text-xs font-medium text-slate-500">
        {content.contact.whatsappLabel || "WhatsApp"}
      </div>
      <div className="font-semibold">{content.contact.whatsapp}</div>
    </div>
  </a>
)}

                {content.contact.address && (
                  <div className="flex items-start gap-3 text-slate-700">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100">
                      <svg className="h-5 w-5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </div>
                    <div>
                      <div className="text-xs font-medium text-slate-500">{content.contact.addressLabel}</div>
                      <div className="font-semibold">{content.contact.address}</div>
                    </div>
                  </div>
                )}

                {content.contact.openingHours && (
                  <div className="flex items-start gap-3 text-slate-700">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100">
                      <svg className="h-5 w-5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div>
                      <div className="text-xs font-medium text-slate-500">{content.contact.openingHoursLabel}</div>
                      <div className="font-semibold">{content.contact.openingHours}</div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-lg">
              <h4 className="font-display text-xl font-bold text-slate-900">{content.contact.title}</h4>
              {content.contact.formNote && (
                <p className="mt-2 text-sm text-slate-500">{content.contact.formNote}</p>
              )}
              <form className="mt-6 space-y-4">
                <input type="text" placeholder={content.contact.form.namePlaceholder} className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm transition-colors focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20" />
                <input type="email" placeholder={content.contact.form.emailPlaceholder} className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm transition-colors focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20" />
                <textarea placeholder={content.contact.form.messagePlaceholder} rows="4" className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm transition-colors focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20" />
                <button type="submit" className="w-full rounded-xl bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-3 font-semibold text-white shadow-lg shadow-blue-600/30 transition-all hover:scale-105 hover:shadow-xl">
                  {content.contact.form.submitButton}
                </button>
              </form>
            </div>
          </div>

          <div className="mt-12 border-t border-slate-200 pt-8 text-center text-sm text-slate-500">
            © {new Date().getFullYear()} {content.business.name} — {content.footer.copyright}
          </div>
        </div>
      </footer>

      {/* CTA sticky mobile moderne */}
      <div className="fixed bottom-0 left-0 right-0 z-40 lg:hidden border-t border-slate-200/80 bg-white/90 p-4 backdrop-blur-xl shadow-2xl">
        <a href="#contact" className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-3.5 font-semibold text-white shadow-lg shadow-blue-600/40">
          {content.nav.ctaLabel}
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </a>
      </div>
    </main>
  );
}