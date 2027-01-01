import { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Sparkles, Flame, Droplet } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    (window as unknown as { __LENIS__?: typeof lenis }).__LENIS__ = lenis;
    lenis.on('scroll', ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      gsap.to('.s-progress', {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: { trigger: rootRef.current, start: 'top top', end: 'bottom bottom', scrub: 0.25 },
      });

      gsap.from('.s-hero-line', {
        yPercent: 110,
        opacity: 0,
        duration: 1.0,
        stagger: 0.1,
        ease: 'power4.out',
        clearProps: 'transform',
      });

      gsap.from('.s-hero-fade', {
        y: 20,
        opacity: 0,
        duration: 0.85,
        stagger: 0.08,
        delay: 0.22,
        ease: 'power3.out',
        clearProps: 'transform',
      });

      gsap.to('.s-sculpture', {
        yPercent: 7,
        scale: 1.04,
        ease: 'none',
        scrollTrigger: { trigger: '.s-hero', start: 'top top', end: 'bottom top', scrub: true },
      });

      gsap.utils.toArray<HTMLElement>('.s-reveal').forEach((el) => {
        gsap.fromTo(
          el,
          { y: 32, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: { trigger: el, start: 'top 90%', once: true },
          }
        );
      });

      gsap.fromTo(
        '.s-card',
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.12,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: '.s-card-grid', start: 'top 92%', once: true },
        }
      );

      gsap.fromTo(
        '.s-note-bar',
        { scaleY: 0 },
        {
          scaleY: 1,
          duration: 0.85,
          stagger: 0.04,
          ease: 'power3.out',
          transformOrigin: 'bottom center',
          scrollTrigger: { trigger: '.s-card-grid', start: 'top 85%', once: true },
        }
      );
    }, rootRef);

    return () => {
      ctx.revert();
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return (
    <div ref={rootRef} className="relative min-h-screen bg-[#FDE6DB] text-[#2D0807]">
      <div className="fixed top-0 left-0 right-0 z-50 h-[2px] pointer-events-none">
        <div className="s-progress h-full w-full origin-left scale-x-0 bg-[#E03E1A]" />
      </div>

      {/* Header */}
      <header className="absolute top-0 left-0 right-0 z-40 px-6 sm:px-10 py-5">
        <div className="mx-auto flex max-w-[1340px] items-center justify-between text-[#FDE6DB]">
          <a href="#top" className="flex items-center gap-2 text-sm font-semibold tracking-tight">
            <Sparkles className="w-4 h-4" />
            <span>Sorell</span>
          </a>
          <nav className="hidden md:flex items-center gap-7 text-xs text-[#FDE6DB]/80">
            <a href="#archive" className="hover:text-white transition-colors">Extraits</a>
            <a href="#notes" className="hover:text-white transition-colors">Botanicals</a>
            <a href="#atelier" className="hover:text-white transition-colors">Grasse Atelier</a>
          </nav>
          <a
            href="#archive"
            className="inline-flex items-center gap-1.5 bg-[#FDE6DB] px-4 py-2 text-[11px] font-semibold text-[#3B0404] hover:bg-white transition-colors"
          >
            Discover
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </header>

      {/* CRIMSON SCULPTURE HERO */}
      <section id="top" className="s-hero relative overflow-hidden bg-gradient-to-b from-[#3B0404] via-[#7A1008] to-[#E03E1A] text-[#FDE6DB] min-h-[720px] flex items-center">
        <img
          src="./images/sculptures.jpg"
          alt="Classical alabaster sculptures bathed in crimson and burnt vermilion light"
          className="s-sculpture pointer-events-none absolute inset-0 h-full w-full object-cover object-right opacity-95"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#3B0404]/92 via-[#520806]/55 to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#FDE6DB] to-transparent" />

        <div className="relative z-10 mx-auto w-full max-w-[1340px] px-6 py-28">
          <div className="max-w-xl">
            <p className="s-hero-fade font-mono text-[10px] uppercase tracking-[0.2em] text-[#FDE6DB]/75 mb-5">
              Hand-Poured in Grasse Â· 30% Extrait
            </p>
            <h1 className="font-serif text-[clamp(3.3rem,6.8vw,5.7rem)] leading-[0.95] tracking-[-0.02em]">
              <span className="reveal-mask">
                <span className="s-hero-line block">Compose quiet</span>
              </span>
              <span className="reveal-mask">
                <span className="s-hero-line block">
                  extraits <span className="text-[#FDE6DB]/60 italic">that</span>
                </span>
              </span>
              <span className="reveal-mask">
                <span className="s-hero-line block text-[#FDE6DB]/60 italic">linger long.</span>
              </span>
            </h1>
            <p className="s-hero-fade mt-5 max-w-md text-sm text-[#FDE6DB]/80 leading-relaxed">
              Small-batch botanical perfumes macerated in dark glass for twelve weeks and paired with sculptural
              ceramic diffusers.
            </p>
            <div className="s-hero-fade mt-8 flex flex-wrap gap-3">
              <a
                href="#archive"
                className="inline-flex items-center gap-2 border border-[#FDE6DB]/35 bg-[#3B0404]/60 backdrop-blur px-6 py-3 text-xs font-medium hover:bg-[#FDE6DB] hover:text-[#3B0404] transition-colors"
              >
                Explore Archive <ArrowRight className="w-3.5 h-3.5" />
              </a>
              <a
                href="#atelier"
                className="inline-flex items-center gap-2 bg-[#FDE6DB] px-6 py-3 text-xs font-semibold text-[#3B0404] hover:bg-white transition-colors"
              >
                Order Sample Set
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* STOCKIST BAR */}
      <section className="bg-[#FDE6DB] py-10 px-6 text-center">
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#7D4D48] mb-5">
          Stocked by apothecaries worldwide
        </p>
        <div className="mx-auto max-w-4xl flex flex-wrap items-center justify-center gap-x-10 gap-y-4 font-serif text-xl text-[#4E1A17]/65">
          <span>Maison Marais</span>
          <span>Aoyama Scent</span>
          <span>Bredgade</span>
          <span>Clerkenwell</span>
          <span>Oslo Form</span>
        </div>
      </section>

      {/* FEATURE OVERVIEW */}
      <section id="archive" className="bg-[#FDE6DB] py-16 sm:py-24 px-6">
        <div className="mx-auto max-w-[1340px]">
          <div className="s-reveal inline-flex items-center gap-2 rounded-xs bg-[#F6D3C5] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#6E1A12] mb-5">
            <Flame className="w-3.5 h-3.5" />
            <span>Fragrance Architecture</span>
          </div>
          <h2 className="s-reveal font-serif text-[clamp(2.5rem,5vw,4.3rem)] leading-[0.98] tracking-[-0.02em] text-[#2D0807] mb-12">
            Everything composed to
            <br />
            <span className="text-[#9B726A] italic">evolve softly on skin.</span>
          </h2>

          <div id="notes" className="s-card-grid grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Card 1 */}
            <article className="s-card group">
              <div className="aspect-[1.2/1] bg-[#3B0404] p-6 flex flex-col justify-between text-[#FDE6DB] overflow-hidden">
                <div className="flex items-center justify-between font-mono text-[10px] text-[#FDE6DB]/65">
                  <span>Accord Spectrum</span>
                  <span>No. 04</span>
                </div>
                <div className="grid grid-cols-12 gap-1.5 items-end h-24">
                  {[35, 52, 68, 84, 72, 48, 92, 76, 58, 42, 65, 88].map((h, i) => (
                    <div key={i} className={`s-note-bar rounded-t-[1px] ${i > 5 && i < 9 ? 'bg-[#E03E1A]' : 'bg-[#FDE6DB]/75'}`} style={{ height: `${h}%` }} />
                  ))}
                </div>
                <div className="flex justify-between font-mono text-[9px] uppercase text-[#FDE6DB]/50">
                  <span>Top Â· Bergamot</span>
                  <span>Base Â· Cedar</span>
                </div>
              </div>
              <h3 className="mt-5 font-serif text-2xl text-[#2D0807]">Botanical Accord Curves</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#7D4D48]">
                Balanced volatility maps ensure citrus openings settle effortlessly into resinous woods.
              </p>
            </article>

            {/* Card 2 */}
            <article className="s-card group">
              <div className="aspect-[1.2/1] bg-[#3B0404] p-6 flex flex-col justify-center overflow-hidden">
                <div className="bg-[#FDE6DB] text-[#2D0807] p-4 shadow-xl space-y-3">
                  <div className="flex items-center justify-between text-[10px] font-mono uppercase">
                    <span className="bg-[#F4C4B2] px-1.5 py-0.5 text-[#5D0F0B]">Macerating</span>
                    <span className="text-[#7D4D48]">Week 08 / 12</span>
                  </div>
                  <p className="font-serif text-xl leading-none">Vetiver &amp; Smoked Fig</p>
                  <div className="h-1.5 w-full bg-[#3B0404]/12 overflow-hidden">
                    <div className="h-full w-[68%] bg-[#E03E1A]" />
                  </div>
                  <div className="flex items-center gap-1.5 text-[10px] text-[#7D4D48]">
                    <Droplet className="w-3 h-3 text-[#E03E1A]" />
                    <span>30% natural extrait concentration</span>
                  </div>
                </div>
              </div>
              <h3 className="mt-5 font-serif text-2xl text-[#2D0807]">Slow Cold Maceration</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#7D4D48]">
                Every batch rests undisturbed in amber carboys before hand-filtration and bottling.
              </p>
            </article>

            {/* Card 3 */}
            <article className="s-card group">
              <div className="aspect-[1.2/1] bg-[#3B0404] p-6 flex flex-col justify-center overflow-hidden">
                <div className="bg-[#FDE6DB] text-[#2D0807] p-4 shadow-xl space-y-2.5 text-[10px] font-mono">
                  <div className="flex justify-between border-b border-[#2D0807]/10 pb-2 text-[#7D4D48]">
                    <span>Harvest</span>
                    <span>Distillation</span>
                  </div>
                  <div className="flex items-center justify-between bg-[#F4C4B2]/60 px-2.5 py-1.5">
                    <span>11 Sep</span>
                    <span className="font-semibold">Bitter Orange Leaf</span>
                  </div>
                  <div className="flex items-center justify-between bg-white px-2.5 py-1.5 border border-[#2D0807]/8">
                    <span>24 Sep</span>
                    <span className="font-semibold">Orris Root Butter</span>
                  </div>
                  <div className="flex items-center justify-between bg-[#F4C4B2]/60 px-2.5 py-1.5">
                    <span>08 Oct</span>
                    <span className="font-semibold">Atlas Cedarwood</span>
                  </div>
                </div>
              </div>
              <h3 className="mt-5 font-serif text-2xl text-[#2D0807]">Seasonal Harvest Calendar</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#7D4D48]">
                Traceable single-origin blossoms harvested once yearly at peak aromatic oil yield.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer id="atelier" className="bg-[#3B0404] text-[#FDE6DB] py-16 px-6">
        <div className="mx-auto max-w-[1340px] flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div className="font-serif text-[clamp(3.6rem,10vw,8rem)] leading-[0.82] tracking-[-0.02em]">
            Sorell<span className="text-[#E03E1A]">.</span>
          </div>
          <div className="flex flex-col sm:items-end gap-2">
            <a
              href="https://sowebuild.in"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#FDE6DB]/80 hover:text-[#FDE6DB] transition-colors"
            >
              <img src="./brand/sowebuild-symbol.svg" alt="SoWeBuild" className="h-3.5 w-3.5 opacity-85" />
              <span>Crafted by sowebuild.in</span>
            </a>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#FDE6DB]/55">
              Â© 2027 Sorell Maison Â· Grasse &amp; Paris
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
