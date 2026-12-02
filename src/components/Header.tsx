import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Soleil, Lune } from './Icones';
import s from './Header.module.css';

const LIENS = [
  { id: 'accueil', label: 'Accueil' },
  { id: 'parcours', label: 'Mon parcours' },
  { id: 'expertises', label: 'Mes expertises' },
  { id: 'realisations', label: 'Réalisations' },
  { id: 'contact', label: 'Contact' },
];

export function Monogramme({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 40 48" aria-hidden="true">
      <defs>
        <linearGradient id="mono" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#D9C9F0" />
          <stop offset="1" stopColor="#9C84C9" />
        </linearGradient>
      </defs>
      <path d="M5 46V4h14a12 12 0 010 24H11" fill="none" stroke="url(#mono)" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M17 46V16h3a3 3 0 010 6h-3" fill="none" stroke="url(#mono)" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Header() {
  const [actif, setActif] = useState('accueil');
  const [defile, setDefile] = useState(false);
  const [menu, setMenu] = useState(false);
  const [clair, setClair] = useState(() => {
    try { return localStorage.getItem('theme') === 'clair'; } catch { return false; }
  });

  useEffect(() => {
    document.documentElement.dataset.theme = clair ? 'clair' : 'sombre';
    try { localStorage.setItem('theme', clair ? 'clair' : 'sombre'); } catch { /* stockage indisponible */ }
  }, [clair]);

  useEffect(() => {
    const onScroll = () => setDefile(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    const sections = LIENS.map((l) => document.getElementById(l.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting)[0];
        if (visible) setActif(visible.target.id);
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    sections.forEach((el) => io.observe(el));
    return () => { window.removeEventListener('scroll', onScroll); io.disconnect(); };
  }, []);

  return (
    <header className={`${s.header} ${defile ? s.defile : ''}`}>
      <div className={s.barre}>
        <a href="#accueil" className={s.marque} aria-label="Pauline D., retour à l'accueil">
          <Monogramme className={s.monogramme} />
          <span className={s.identite}>
            <span className={s.nom}>Pauline D.</span>
            <span className={s.sousTitre}>Ingénieure cybersécurité · GRC</span>
          </span>
        </a>
        <nav aria-label="Navigation principale" className={s.nav}>
          <ul>
            {LIENS.map((l) => (
              <li key={l.id}>
                <a href={`#${l.id}`} aria-current={actif === l.id ? 'true' : undefined}>
                  {l.label}
                  {actif === l.id && <motion.span layoutId="soulignement" className={s.soulignement} />}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a href="#contact" className={s.contact}><Mail width={18} height={18} />Me contacter</a>
        <button type="button" className={s.burger} aria-expanded={menu} aria-controls="menu-mobile"
          aria-label={menu ? 'Fermer le menu' : 'Ouvrir le menu'} onClick={() => setMenu((m) => !m)}>
          <span /><span />
        </button>
        <button type="button" className={s.theme} onClick={() => setClair((c) => !c)}
          aria-label={clair ? 'Passer au thème sombre' : 'Passer au thème clair'}>
          {clair ? <Lune /> : <Soleil />}
        </button>
      </div>
      {menu && (
        <nav id="menu-mobile" aria-label="Navigation mobile" className={s.menuMobile}>
          <ul>
            {LIENS.map((l) => (
              <li key={l.id}><a href={`#${l.id}`} onClick={() => setMenu(false)}>{l.label}</a></li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
