import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import s from './Header.module.css';

const LIENS = [
  { id: 'accueil', label: 'Accueil' },
  { id: 'parcours', label: 'Mon parcours' },
  { id: 'expertises', label: 'Mes expertises' },
  { id: 'realisations', label: 'Réalisations' },
  { id: 'contact', label: 'Contact' },
];

export default function Header() {
  const [actif, setActif] = useState('accueil');
  const [defile, setDefile] = useState(false);

  useEffect(() => {
    const onScroll = () => setDefile(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    const sections = LIENS.map((l) => document.getElementById(l.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActif(visible.target.id);
      },
      { rootMargin: '-40% 0px -50% 0px', threshold: [0, 0.25, 0.5] },
    );
    sections.forEach((el) => io.observe(el));
    return () => {
      window.removeEventListener('scroll', onScroll);
      io.disconnect();
    };
  }, []);

  return (
    <header className={`${s.header} ${defile ? s.defile : ''}`}>
      <div className={`conteneur ${s.barre}`}>
        <a href="#accueil" className={s.marque} aria-label="Pauline D., retour à l'accueil">
          <span className={s.monogramme} aria-hidden="true">P.</span>
          <span className={s.nom}>Pauline D.</span>
        </a>
        <nav aria-label="Navigation principale" className={s.nav}>
          <ul>
            {LIENS.slice(0, 4).map((l) => (
              <li key={l.id}>
                <a href={`#${l.id}`} aria-current={actif === l.id ? 'true' : undefined}>
                  {l.label}
                  {actif === l.id && <motion.span layoutId="soulignement" className={s.soulignement} />}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a href="#contact" className={s.contact}>Me contacter</a>
      </div>
    </header>
  );
}
