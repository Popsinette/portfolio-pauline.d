import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { univers, type UniversKey } from '../content/univers';
import penseuse from '../assets/poses/penseuse.webp';
import s from './Hero.module.css';

const POSE_ACCUEIL = { src: penseuse, w: 280, h: 461, alt: 'Pauline, assise, réfléchit le menton dans la main' };

const PLACEMENTS: Record<UniversKey, string> = {
  gouvernance: s.p1,
  resilience: s.p2,
  risques: s.p3,
  technique: s.p4,
};

const entree = (delai: number) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay: delai, ease: [0.22, 1, 0.36, 1] as const },
});

export default function Hero({ onOpen }: { onOpen: (k: UniversKey) => void }) {
  const [survol, setSurvol] = useState<UniversKey | null>(null);
  const actif = univers.find((u) => u.key === survol);
  const pose = actif ? actif.pose : POSE_ACCUEIL;
  const assise = !actif;

  return (
    <section id="accueil" className={s.hero}>
      <div className={`conteneur ${s.grille}`}>
        <div className={s.texte}>
          <motion.p className={s.titrePro} {...entree(0.05)}>Ingénieure cybersécurité, SSI interne et conseil GRC</motion.p>
          <motion.h1 className={s.accroche} {...entree(0.15)}>
            La sécurité des systèmes d'information, de la politique jusqu'au terrain.
          </motion.h1>
          <motion.p className={s.presentation} {...entree(0.3)}>
            Ingénieure cybersécurité, je travaille sur des sujets de gouvernance, de gestion des risques et de sécurité
            opérationnelle. J'aime comprendre les environnements, structurer les démarches SSI et accompagner leur mise en
            œuvre, en tenant compte des contraintes et des réalités du terrain.
          </motion.p>
          <motion.div className={s.actions} {...entree(0.45)}>
            <a href="#parcours" className={s.boutonPlein}>Découvrir mon parcours</a>
            <a href="#expertises" className={s.boutonLigne}>Découvrir mes expertises</a>
          </motion.div>
        </div>

        <div className={s.scene} onMouseLeave={() => setSurvol(null)}>
          <motion.div
            className={s.halo}
            animate={{ background: `radial-gradient(closest-side, ${actif ? actif.color : 'var(--lavande)'}, transparent)` }}
            transition={{ duration: 0.6 }}
            aria-hidden="true"
          />
          <motion.svg className={s.orbite} viewBox="0 0 600 300" aria-hidden="true"
            initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.2, delay: 0.3 }}>
            <ellipse cx="300" cy="150" rx="292" ry="118" />
            <ellipse cx="300" cy="150" rx="250" ry="92" className={s.orbiteInterne} />
          </motion.svg>

          <AnimatePresence>
            {assise && (
              <motion.div key="bureau" className={s.bureau} aria-hidden="true"
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }} />
            )}
          </AnimatePresence>
          <div className={s.ombre} aria-hidden="true" />

          <div className={s.personnage}>
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.img
                key={pose.src}
                src={pose.src}
                alt={pose.alt}
                width={pose.w}
                height={pose.h}
                style={{ height: `${(pose.h / 498) * 100}%` }}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
              />
            </AnimatePresence>
          </div>

          {univers.map((u, i) => (
            <motion.button
              key={u.key}
              type="button"
              className={`${s.badge} ${PLACEMENTS[u.key]} ${survol === u.key ? s.badgeActif : ''}`}
              style={{ '--c': u.color } as React.CSSProperties}
              onMouseEnter={() => setSurvol(u.key)}
              onFocus={() => setSurvol(u.key)}
              onBlur={() => setSurvol(null)}
              onClick={() => onOpen(u.key)}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.7 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              aria-label={`${u.name} : ${u.short}. Voir l'univers`}
            >
              <img src={u.image} alt="" className={s.vignette} style={{ objectPosition: u.imagePosition }} />
              <span className={s.badgeTexte}>
                <span className={s.badgeNom}>{u.name}</span>
                <span className={s.badgeSujets}>{u.short}</span>
              </span>
            </motion.button>
          ))}

          <p className={s.legende} aria-live="polite">
            {actif ? `${actif.name} : ${actif.subjects.slice(0, 4).join(', ')}…` : 'Choisissez un univers pour le découvrir.'}
          </p>
        </div>
      </div>
    </section>
  );
}
