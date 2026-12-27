import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ArrowLeft, ArrowRight, Image as ImageIcon } from 'lucide-react';

export function ProjectScreenshotGallery({ title, screenshots }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const imageRef = useRef(null);
  const activeScreenshot = screenshots[activeIndex];

  useEffect(() => {
    if (!imageRef.current) return undefined;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const tween = gsap.fromTo(
      imageRef.current,
      { autoAlpha: 0.25, y: prefersReducedMotion ? 0 : 12, scale: prefersReducedMotion ? 1 : 1.018 },
      { autoAlpha: 1, y: 0, scale: 1, duration: prefersReducedMotion ? 0.15 : 0.65, ease: 'power3.out' },
    );

    return () => tween.kill();
  }, [activeIndex]);

  const showScreenshot = (nextIndex) => {
    setActiveIndex((nextIndex + screenshots.length) % screenshots.length);
  };

  return (
    <section className="project-gallery" aria-label={`${title} screenshots`}>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <ImageIcon className="h-4 w-4 text-(--accent)" aria-hidden="true" />
          <p className="font-mono-tech m-0 text-[11px] tracking-[0.14em] text-(--text-secondary) uppercase">
            Project screens
          </p>
        </div>
        <span className="font-mono-tech text-[11px] tracking-[0.12em] text-(--text-secondary)" aria-live="polite">
          {String(activeIndex + 1).padStart(2, '0')} / {String(screenshots.length).padStart(2, '0')}
        </span>
      </div>

      <div className="project-gallery-frame group relative overflow-hidden border border-(--border-subtle) bg-(--bg-primary)">
        <div className="project-gallery-image-wrap overflow-hidden">
          <img
            ref={imageRef}
            key={activeScreenshot.src}
            src={activeScreenshot.src}
            alt={activeScreenshot.alt}
            className="project-gallery-image block h-auto w-full"
            loading="lazy"
            decoding="async"
          />
        </div>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-gradient-to-t from-black/75 via-black/20 to-transparent px-4 pt-12 pb-4 sm:px-6 sm:pb-5">
          <span className="font-mono-tech text-[11px] tracking-[0.12em] text-white/90 uppercase">
            {activeScreenshot.label}
          </span>
          {screenshots.length > 1 ? (
            <div className="pointer-events-auto flex gap-2">
              <button
                type="button"
                onClick={() => showScreenshot(activeIndex - 1)}
                aria-label="Previous screenshot"
                className="architect-btn grid h-10 w-10 place-items-center border border-white/30 bg-black/45 text-white backdrop-blur-md transition hover:border-white hover:bg-black/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => showScreenshot(activeIndex + 1)}
                aria-label="Next screenshot"
                className="architect-btn grid h-10 w-10 place-items-center border border-white/30 bg-black/45 text-white backdrop-blur-md transition hover:border-white hover:bg-black/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          ) : null}
        </div>
      </div>

      {screenshots.length > 1 ? (
        <div className="mt-3 grid grid-cols-2 gap-3" role="group" aria-label="Choose a screenshot">
          {screenshots.map((screenshot, index) => (
            <button
              key={screenshot.src}
              type="button"
              onClick={() => showScreenshot(index)}
              aria-label={`Show ${screenshot.label}`}
              aria-pressed={index === activeIndex}
              className={`project-gallery-thumb overflow-hidden border text-left transition duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--accent) ${index === activeIndex ? 'border-(--accent) opacity-100' : 'border-(--border-subtle) opacity-65 hover:opacity-100'}`}
            >
              <img src={screenshot.src} alt="" className="block aspect-[16/9] h-auto w-full object-cover object-top" loading="lazy" />
              <span className="font-mono-tech block px-3 py-2 text-[10px] tracking-[0.1em] text-(--text-secondary) uppercase">
                {screenshot.label}
              </span>
            </button>
          ))}
        </div>
      ) : null}
    </section>
  );
}
