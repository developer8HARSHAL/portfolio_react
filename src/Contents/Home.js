import { useRef } from 'react';
import PillButton from '../Components/ui/PillButton';
import SocialLinks from '../Components/ui/SocialLinks';
import Container from '../Components/ui/Container';
import { RESUME_URL } from '../config/navigation';
import SOCIAL_LINK_ITEMS from '../data/socialLinks';
import { scrollToId } from '../utils/scrollToId';

const CONTENT = {
  availability: 'Open to frontend & full-stack roles',
  headline: ['Web products,', 'built end-to-end.'],
  description:
    'I build React interfaces, connect APIs, and ship complete web products.',
  primaryCta: 'Explore projects',
  resumeCta: 'Resume',
  portrait: {
    src: '/assets/linkedin2.png',
    alt: 'Portrait of Harshal Pinge',
  },
};

function motionAllowed() {
  return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export default function Home() {
  const portraitRef = useRef(null);

  const handlePointerMove = (e) => {
    if (e.pointerType !== 'mouse' || !motionAllowed()) return;
    const el = portraitRef.current;
    if (!el) return;
    const b = el.getBoundingClientRect();
    const x = (e.clientX - b.left) / b.width - 0.5;
    const y = (e.clientY - b.top) / b.height - 0.5;
    el.style.transform = `perspective(900px) rotateY(${x * 4}deg) rotateX(${-y * 4}deg)`;
  };

  const handlePointerLeave = () => {
    if (portraitRef.current) portraitRef.current.style.transform = '';
  };

  return (
    <section
      id="home"
      aria-labelledby="home-heading"
      className="relative min-h-svh bg-canvas text-foreground"
    >
      <Container
        className="relative flex min-h-svh flex-col justify-center
                   pt-[calc(5.5rem+env(safe-area-inset-top))] pb-16
                   lg:pt-[clamp(7rem,12vh,9rem)] lg:pb-20"
      >
        <div
          className="grid w-full items-center gap-10 sm:gap-12
                     lg:grid-cols-[minmax(0,1fr)_340px]
                     lg:gap-[clamp(3rem,5vw,5rem)]
                     xl:grid-cols-[minmax(0,1fr)_380px]"
        >

          {/* ── LEFT ─────────────────────────────────────────── */}
          <div className="min-w-0">

            {/* availability badge */}
            <div className="mb-9 inline-flex items-center gap-3 sm:mb-10">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-foreground/30 motion-reduce:animate-none" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-foreground" />
              </span>
              <span className="font-mono text-small uppercase tracking-widest text-muted">
                {CONTENT.availability}
              </span>
            </div>

            {/* headline
                Reduced from clamp(3.8rem,9.8vw,10rem)
                to clamp(3rem,7.5vw,7.8rem) — still dominant
                but not overflowing at mid viewports             */}
            <h1
              id="home-heading"
              className="mb-8 font-display font-bold
                         leading-[0.92] tracking-[-0.045em]
                         text-[clamp(3rem,7.5vw,7.8rem)]
                         sm:mb-9"
            >
              <span className="block text-foreground">
                {CONTENT.headline[0]}
              </span>
              <span className="block text-foreground/35">
                {CONTENT.headline[1]}
              </span>
            </h1>

            {/* description — single line at desktop, no orphan */}
            <p
              className="mb-11 max-w-[48ch] font-sans
                         text-[clamp(1.4rem,1.7vw,1.8rem)]
                         leading-[1.6] text-muted-strong sm:mb-12"
            >
              {CONTENT.description}
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3 sm:gap-4">
              <PillButton
                label={CONTENT.primaryCta}
                href="#project"
                variant="accent"
                onClick={(e) => { e.preventDefault(); scrollToId('project'); }}
              />
              <PillButton
                label={CONTENT.resumeCta}
                href={RESUME_URL}
                variant="ghost-dark"
                external
                icon="external"
              />
            </div>

            {/* social */}
            <div className="mt-6 sm:mt-7">
              <SocialLinks tone="dark" size="large" links={SOCIAL_LINK_ITEMS} />
            </div>

          </div>

          {/* ── RIGHT — portrait ─────────────────────────────── */}
          <div className="flex w-full justify-center lg:justify-self-end">
            <div
              ref={portraitRef}
              onPointerMove={handlePointerMove}
              onPointerLeave={handlePointerLeave}
              className="group relative aspect-[4/5] w-[min(18rem,78vw)]
                         transition-transform duration-200 ease-out
                         motion-reduce:transform-none
                         sm:w-[min(20rem,58vw)] lg:w-[340px] xl:w-[380px]"
            >
              {/* ghost offset border
                  Uses a solid foreground/25 — works on both light + dark
                  because it's always a tint of whatever foreground is       */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-[10px]
                           translate-x-[10px] translate-y-[10px] rotate-[1.5deg]
                           rounded-[1.6rem] border border-foreground/25
                           transition-transform duration-500
                           group-hover:rotate-[0.4deg] group-hover:translate-x-[6px]
                           motion-reduce:transition-none"
              />

              {/* portrait frame
                  bg-surface gives enough contrast on dark canvas to separate
                  the frame from the page, without a harsh border              */}
              <div
                className="relative h-full w-full overflow-hidden
                           rounded-[1.35rem] border border-foreground/10
                           bg-surface"
              >
                <img
                  src={CONTENT.portrait.src}
                  alt={CONTENT.portrait.alt}
                  width="400"
                  height="500"
                  loading="eager"
                  fetchPriority="high"
                  className="h-full w-full scale-[1.08] object-cover object-[center_18%]"
                  /*
                   * NO mix-blend-mode here.
                   * On light theme: white photo bg blends with warm canvas
                   *   naturally because bg-surface ≈ canvas color.
                   * On dark theme: mix-blend-mode:multiply was making the
                   *   photo near-black. Removed entirely.
                   * The slight white halo on light mode from the photo
                   *   background is acceptable and actually frames the face.
                   */
                />
              </div>
            </div>
          </div>

        </div>
      </Container>
    </section>
  );
}