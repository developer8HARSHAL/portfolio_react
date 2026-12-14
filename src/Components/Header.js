import { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { navLinks, secondaryLinks, RESUME_URL } from '../config/navigation';
import Container from './ui/Container';
import PillButton from './ui/PillButton';
import { useTheme } from '../context/ThemeContext';
import { scrollToId } from '../utils/scrollToId';

const HIDE_AFTER = 80;
const REVEAL_ZONE = 80;
const HIDE_DELAY = 450;
const SCROLL_STEP = 6;

const MOBILE_RAIL_ITEMS = [
  { label: 'Home', id: 'home', kind: 'scroll' },
  ...navLinks.filter((item) => item.id !== 'contact'),
  ...secondaryLinks,
  ...navLinks.filter((item) => item.id === 'contact'),
];

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [menuOpenedFromRail, setMenuOpenedFromRail] = useState(false);
  const [showMobileRail, setShowMobileRail] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isHidden, setIsHidden] = useState(false);
  const headerRef = useRef(null);
  const hideTimerRef = useRef(0);
  const hoverRef = useRef(false);
  const focusRef = useRef(false);
  const menuOpenRef = useRef(false);
  const mobileMenuRef = useRef(null);
  const mobileToggleRef = useRef(null);
  const railToggleRef = useRef(null);
  const menuReturnFocusRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const sectionIds = ['home', ...navLinks.filter((item) => item.kind === 'scroll').map((item) => item.id)];

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      const homeSection = document.getElementById('home');
      const pastHero = !homeSection || homeSection.getBoundingClientRect().bottom <= 100;
      setShowMobileRail(location.pathname !== '/' || (window.scrollY > 80 && pastHero));

      const markerY = Math.min(180, Math.max(100, window.innerHeight * 0.3));
      const current = sectionIds
        .map((id) => ({ id, element: document.getElementById(id) }))
        .filter(({ element }) => element && element.getBoundingClientRect().top <= markerY)
        .pop();

      setActiveSection(current?.id || 'home');
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);
    handleScroll();
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [location.pathname]);

  useEffect(() => {
    menuOpenRef.current = isMobileMenuOpen;
    if (isMobileMenuOpen && !menuOpenedFromRail) setIsHidden(false);
  }, [isMobileMenuOpen, menuOpenedFromRail]);

  useEffect(() => {
    setIsHidden(false);
  }, [location.pathname]);

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return undefined;

    const fineHover = window.matchMedia('(hover: hover) and (pointer: fine)');
    let lastY = window.scrollY;
    let frame = 0;

    const showHeader = () => {
      clearTimeout(hideTimerRef.current);
      setIsHidden(false);
    };

    const scheduleHide = () => {
      clearTimeout(hideTimerRef.current);
      hideTimerRef.current = setTimeout(() => {
        if (hoverRef.current || focusRef.current || menuOpenRef.current) return;
        if (window.scrollY > HIDE_AFTER) setIsHidden(true);
      }, HIDE_DELAY);
    };

    const handleScrollVisibility = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const y = window.scrollY;
        const delta = y - lastY;

        if (y <= HIDE_AFTER) {
          lastY = y;
          showHeader();
          return;
        }
        if (Math.abs(delta) < SCROLL_STEP) return;
        lastY = y;

        const engaged = hoverRef.current || focusRef.current || menuOpenRef.current;
        if (delta > 0 && !engaged) setIsHidden(true);
        if (delta < 0 && !fineHover.matches) showHeader();
      });
    };

    const handlePointerMove = (event) => {
      if (event.pointerType !== 'mouse') return;
      const inZone = event.clientY <= REVEAL_ZONE || header.contains(event.target);
      if (inZone) {
        hoverRef.current = true;
        showHeader();
      } else if (hoverRef.current) {
        hoverRef.current = false;
        scheduleHide();
      }
    };

    const handleFocusIn = (event) => {
      if (!event.target.matches(':focus-visible')) return;
      focusRef.current = true;
      showHeader();
    };

    const handleFocusOut = (event) => {
      if (header.contains(event.relatedTarget)) return;
      focusRef.current = false;
      scheduleHide();
    };

    window.addEventListener('scroll', handleScrollVisibility, { passive: true });
    document.addEventListener('pointermove', handlePointerMove, { passive: true });
    header.addEventListener('focusin', handleFocusIn);
    header.addEventListener('focusout', handleFocusOut);

    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(hideTimerRef.current);
      window.removeEventListener('scroll', handleScrollVisibility);
      document.removeEventListener('pointermove', handlePointerMove);
      header.removeEventListener('focusin', handleFocusIn);
      header.removeEventListener('focusout', handleFocusOut);
    };
  }, []);


  useEffect(() => {
    if (!isMobileMenuOpen) return undefined;

    const menu = mobileMenuRef.current;
    const firstItem = menu?.querySelector('[data-mobile-nav-first]');
    const fallbackItem = menu?.querySelector('a[href], button:not([disabled])');
    (firstItem || fallbackItem)?.focus();

    const handleKeyDown = (event) => {
      if (event.key !== 'Escape') return;
      event.preventDefault();
      setIsMobileMenuOpen(false);
      window.requestAnimationFrame(() => menuReturnFocusRef.current?.focus());
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isMobileMenuOpen]);

  useEffect(() => {
    if (!isMobileMenuOpen) return undefined;

    const handleOutsidePointerDown = (event) => {
      const target = event.target;
      if (mobileMenuRef.current?.contains(target)) return;
      if (target.closest?.('.mobile-menu-container')) return;
      if (target.closest?.('[aria-controls="mobile-navigation"]')) return;
      setIsMobileMenuOpen(false);
    };

    document.addEventListener('pointerdown', handleOutsidePointerDown);
    return () => document.removeEventListener('pointerdown', handleOutsidePointerDown);
  }, [isMobileMenuOpen]);

  // Sliding underline beneath the active desktop nav item.
  const navRefs = useRef({});
  const [indicator, setIndicator] = useState({ left: 0, width: 0, ready: false });

  useEffect(() => {
    const activeItem = navLinks.find((item) => isActive(item));
    const el = activeItem && navRefs.current[activeItem.id];
    if (el) {
      setIndicator({ left: el.offsetLeft, width: el.offsetWidth, ready: true });
    } else {
      setIndicator((prev) => ({ ...prev, ready: false }));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeSection, location.pathname]);

  const toggleMobileMenu = (event) => {
    event?.stopPropagation();
    if (!isMobileMenuOpen) {
      const trigger = event?.currentTarget;
      menuReturnFocusRef.current = trigger || mobileToggleRef.current;
      setMenuOpenedFromRail(trigger?.dataset?.mobileNavTrigger === 'true');
      setIsMobileMenuOpen(true);
      return;
    }
    setIsMobileMenuOpen(false);
  };

  const closeMobileMenu = (restoreFocus = false) => {
    setIsMobileMenuOpen(false);
    if (restoreFocus) {
      window.requestAnimationFrame(() => menuReturnFocusRef.current?.focus());
    }
  };

  const goToSection = (targetId) => {
    if (location.pathname !== '/') {
      navigate(`/#${targetId}`);
      closeMobileMenu();
      return;
    }

    if (scrollToId(targetId)) {
      setActiveSection(targetId);
    }
    closeMobileMenu();
  };

  const isActive = (item) =>
    item.kind === 'route'
      ? location.pathname === item.path
      : location.pathname === '/' && activeSection === item.id;

  const activeRailItem = MOBILE_RAIL_ITEMS.find(isActive) || MOBILE_RAIL_ITEMS[0];
  const activeRailIndex = Math.max(0, MOBILE_RAIL_ITEMS.findIndex((item) => item.id === activeRailItem.id));
  const hidden = isHidden && (!isMobileMenuOpen || menuOpenedFromRail);

  return (
    <>
    <header
      ref={headerRef}
      className={`fixed top-0 left-0 right-0 lg:left-10 lg:right-10 z-50 transition-all duration-500 ${hidden ? '-translate-y-2 opacity-0 pointer-events-none' : ''
        } ${isScrolled
          ? 'bg-canvas/95 backdrop-blur-xl border-b border-line shadow-lg'
          : 'bg-canvas/80 lg:bg-transparent backdrop-blur-lg lg:backdrop-blur-none'
        }`}
    >
      <Container>
        <div className="flex items-center justify-between gap-8 py-4 lg:py-5">
          <Link
            to="/"
            className="relative z-50 flex-shrink-0 font-display text-[18px] sm:text-[18px] font-extrabold text-foreground -tracking-tighter rounded-lg px-2 py-1 -ml-2"
          >
            Harshal Pinge.
          </Link>

          <nav className="relative hidden lg:flex items-center gap-1 xl:gap-2">
            {navLinks.map((item) =>
              item.kind === 'route' ? (
                <Link
                  key={item.id}
                  ref={(el) => { navRefs.current[item.id] = el; }}
                  to={item.path}
                  className={`relative px-4 py-2 text-[14px] font-medium rounded-lg transition-colors duration-300 ${isActive(item) ? 'text-foreground' : 'text-stone-400 hover:text-foreground'
                    }`}
                >
                  {item.label}
                </Link>
              ) : (
                <button
                  key={item.id}
                  ref={(el) => { navRefs.current[item.id] = el; }}
                  type="button"
                  onClick={() => goToSection(item.id)}
                  className={`relative px-4 py-2 text-[14px] font-medium rounded-lg transition-colors duration-300 cursor-pointer ${isActive(item) ? 'text-foreground' : 'text-stone-400 hover:text-foreground'
                    }`}
                >
                  {item.label}
                </button>
              )
            )}
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute bottom-0 h-[2px] rounded-full bg-foreground transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] ${indicator.ready ? 'opacity-100' : 'opacity-0'
                }`}
              style={{ left: indicator.left, width: indicator.width }}
            />
          </nav>

          <div className="hidden lg:flex items-center gap-3 flex-shrink-0">
            <div className="pill-dark">
              <span className="w-1.5 h-1.5 rounded-full bg-foreground"></span>
              available for work
            </div>

            <button
              type="button"
              onClick={toggleTheme}
              className="theme-toggle"
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {theme === 'dark' ? (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              ) : (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                </svg>
              )}
            </button>

            <PillButton
              label="Reach me out"
              href="#contact"
              onClick={(event) => {
                event.preventDefault();
                goToSection('contact');
              }}
            />
          </div>

          <div className="lg:hidden flex items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              className="theme-toggle"
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {theme === 'dark' ? (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              ) : (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                </svg>
              )}
            </button>

            <button
              ref={mobileToggleRef}
              type="button"
              onClick={toggleMobileMenu}
              className={`relative ${isMobileMenuOpen ? 'z-[70]' : 'z-50'
                } w-10 h-10 flex items-center justify-center bg-white/10 hover:bg-white/20 border border-line rounded-tile transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-white/40 flex-shrink-0`}
              aria-label={isMobileMenuOpen ? 'Close section navigation' : 'Open section navigation'}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-navigation"
            >
              <div className="w-5 h-4 flex flex-col justify-between">
                <span className={`w-full h-0.5 bg-foreground rounded-full transition-all duration-300 ${isMobileMenuOpen ? 'rotate-45 translate-y-[7px]' : ''}`} />
                <span className={`w-full h-0.5 bg-foreground rounded-full transition-all duration-300 ${isMobileMenuOpen ? 'opacity-0' : ''}`} />
                <span className={`w-full h-0.5 bg-foreground rounded-full transition-all duration-300 ${isMobileMenuOpen ? '-rotate-45 -translate-y-[7px]' : ''}`} />
              </div>
            </button>
          </div>
        </div>
      </Container>
    </header>
      {createPortal(
        <div
          className="mobile-menu-container pointer-events-none fixed inset-0 z-[100] lg:hidden"
          aria-hidden={!showMobileRail && !isMobileMenuOpen}
        >
          {showMobileRail && (
            <button
              ref={railToggleRef}
              data-mobile-nav-trigger="true"
              type="button"
              onClick={toggleMobileMenu}
              aria-label={isMobileMenuOpen ? 'Close section navigation' : `Open section navigation. Current section: ${activeRailItem.label}, ${activeRailIndex + 1} of ${MOBILE_RAIL_ITEMS.length}`}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-navigation"
              className={`pointer-events-auto fixed right-2 top-1/2 z-[102] flex min-h-[112px] w-10 -translate-y-1/2 flex-col items-center justify-center gap-2 rounded-full border border-line bg-canvas/95 px-2 py-3 text-foreground shadow-xl backdrop-blur-xl transition-colors hover:bg-surface motion-reduce:transition-none ${isMobileMenuOpen ? 'border-accent' : ''}`}
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                <path d={isMobileMenuOpen ? 'M6 6l12 12M18 6L6 18' : 'M4 7h16M4 12h16M4 17h16'} strokeWidth="1.8" strokeLinecap="round" />
              </svg>
              <span className="text-[10px] font-semibold uppercase tracking-[0.16em]" style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}>
                {activeRailItem.label}
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
            </button>
          )}

          <aside
            aria-label="Section navigation"
            aria-hidden={!isMobileMenuOpen}
            id="mobile-navigation"
            ref={mobileMenuRef}
            className={`pointer-events-auto fixed right-14 top-1/2 z-[101] flex max-h-[72vh] w-56 max-w-[calc(100vw-4.5rem)] -translate-y-1/2 flex-col overflow-hidden rounded-2xl border border-line bg-canvas/95 p-3 text-foreground shadow-2xl backdrop-blur-xl transition-[opacity,transform,visibility] duration-200 ease-out motion-reduce:transition-none ${isMobileMenuOpen ? 'visible translate-x-0 opacity-100' : 'invisible pointer-events-none translate-x-2 opacity-0'}`}
          >
            <div className="mb-2 flex items-center justify-between gap-3 border-b border-line px-1 pb-3">
              <div className="min-w-0">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">Jump to</p>
                <p className="mt-1 truncate text-sm font-semibold text-foreground">{activeRailItem.label}</p>
              </div>
              <button
                type="button"
                onClick={() => closeMobileMenu(true)}
                aria-label="Close section navigation"
                className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full border border-line bg-surface text-foreground transition-colors hover:bg-surface-raised focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                  <path d="M6 6l12 12M18 6L6 18" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
              </button>
            </div>

            <nav aria-label="Jump to portfolio destination" className="flex min-h-0 flex-1 flex-col gap-1 overflow-y-auto overscroll-contain">
              {MOBILE_RAIL_ITEMS.map((item, index) => {
                const active = isActive(item);
                const itemClass = `group flex min-h-10 w-full flex-shrink-0 items-center gap-3 rounded-lg border px-3 py-2 text-left text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent motion-reduce:transition-none ${active ? 'border-line bg-surface-raised text-foreground' : 'border-transparent text-muted-strong hover:border-line hover:bg-surface hover:text-foreground'}`;
                const itemContent = (
                  <>
                    <span className={`w-5 flex-shrink-0 font-mono text-[10px] ${active ? 'text-accent' : 'text-muted'}`}>
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="min-w-0 flex-1">{item.label}</span>
                    <svg className={`h-3.5 w-3.5 flex-shrink-0 transition-transform duration-150 ${active ? 'text-accent' : 'text-muted group-hover:translate-x-0.5 group-hover:text-foreground'}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                      {item.kind === 'route' ? (
                        <path d="M7 17L17 7M8 7h9v9" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                      ) : (
                        <path d="M5 12h14m-6-6l6 6-6 6" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                      )}
                    </svg>
                  </>
                );

                return item.kind === 'route' ? (
                  <Link
                    key={item.id}
                    to={item.path}
                    onClick={() => closeMobileMenu()}
                    aria-current={active ? 'page' : undefined}
                    data-mobile-nav-first={index === 0 ? 'true' : undefined}
                    className={`${itemClass} group`}
                  >
                    {itemContent}
                  </Link>
                ) : (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => goToSection(item.id)}
                    aria-current={active ? 'location' : undefined}
                    data-mobile-nav-first={index === 0 ? 'true' : undefined}
                    className={`${itemClass} group`}
                  >
                    {itemContent}
                  </button>
                );
              })}
            </nav>

            <div className="mt-2 flex items-center justify-between gap-2 border-t border-line px-1 pt-3 text-[10px] text-muted">
              <span>Portfolio sections</span>
              <a
                href={RESUME_URL}
                target="_blank"
                rel="noreferrer"
                onClick={() => closeMobileMenu()}
                className="inline-flex min-h-8 items-center gap-1 rounded-md px-2 font-semibold text-foreground transition-colors hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                Resume
                <svg className="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                  <path d="M14 5h5v5M19 5l-8 8M18 13v5a1 1 0 01-1 1H6a1 1 0 01-1-1V7a1 1 0 011-1h5" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </div>
          </aside>
        </div>,
        document.body
      )}
    </>
  );
};

export default Header;