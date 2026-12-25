import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

const header = document.querySelector<HTMLElement>('[data-site-header]');
const mobileMenu = document.querySelector<HTMLDetailsElement>('[data-mobile-menu]');

if (mobileMenu) {
  const summary = mobileMenu.querySelector('summary');

  mobileMenu.addEventListener('click', (event) => {
    const link = (event.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
    if (link && event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
      mobileMenu.open = false;
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && mobileMenu.open) {
      mobileMenu.open = false;
      summary?.focus();
    }
  });

  document.addEventListener('click', (event) => {
    if (mobileMenu.open && !header?.contains(event.target as Node)) {
      mobileMenu.open = false;
    }
  });

  window.matchMedia('(width > 900px)').addEventListener('change', (event) => {
    if (event.matches) mobileMenu.open = false;
  });
}

gsap.registerPlugin(ScrollTrigger);

const media = gsap.matchMedia();

media.add('(prefers-reduced-motion: no-preference)', () => {
  const heroRule = document.querySelector<HTMLElement>('[data-hero-rule]');
  if (heroRule && window.scrollY < 24 && !window.location.hash) {
    gsap.from(heroRule, {
      scaleX: 0.35,
      duration: 0.5,
      ease: 'power2.out',
      clearProps: 'transform',
    });
  }

  document.querySelectorAll<HTMLElement>('[data-flow-line]').forEach((line) => {
    gsap.from(line, {
      scaleY: 0.2,
      duration: 0.44,
      ease: 'power2.out',
      clearProps: 'transform',
      scrollTrigger: { trigger: line, start: 'top 90%', once: true },
    });
  });
});

media.add('(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)', () => {
  const lenis = new Lenis({ autoRaf: false, syncTouch: false });
  const updateLenis = (seconds: number) => lenis.raf(seconds * 1000);
  const stopAtAnchor = (event: MouseEvent) => {
    if ((event.target as HTMLElement).closest('a[href^="#"]')) lenis.reset();
  };
  const scrollKeys = ['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '];
  const stopForKeyboardScroll = (event: KeyboardEvent) => {
    if (!event.defaultPrevented && lenis.isScrolling === 'smooth' && scrollKeys.includes(event.key)) {
      lenis.reset();
    }
  };
  const syncAfterHashChange = () => lenis.reset();

  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(updateLenis);
  document.addEventListener('click', stopAtAnchor);
  document.addEventListener('keydown', stopForKeyboardScroll);
  window.addEventListener('hashchange', syncAfterHashChange);

  return () => {
    document.removeEventListener('click', stopAtAnchor);
    document.removeEventListener('keydown', stopForKeyboardScroll);
    window.removeEventListener('hashchange', syncAfterHashChange);
    gsap.ticker.remove(updateLenis);
    lenis.destroy();
  };
});
