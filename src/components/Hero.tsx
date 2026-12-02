import { useState, type ComponentType, type SVGProps } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { univers, type UniversKey } from '../content/univers';
import penseuse from '../assets/poses/penseuse.webp';
import { Alerte, Bouclier, Engrenage, Fleche, FlecheBas, GitHub, Lecture, LinkedIn, Mail, Pouls, Reseau } from './Icones';
import { CONTACT } from '../content/contact';
import s from './Hero.module.css';

const POSE_ACCUEIL = { src: penseuse, w: 280, h: 461, alt: 'Pauline, assise sur son bureau, le menton dans la main' };

const ICONES: Record<UniversKey, ComponentType<SVGProps<SVGSVGElement>>> = {
  gouvernance: Bouclier,
  risques: Alerte,
  resilience: Reseau,
  technique: Engrenage,
};
const CARTE_CLASSE: Record<UniversKey, string> = {
  gouvernance: s.cGouv,
  risques: s.cRisq,
  resilience: s.cResi,
  technique: s.cTech,
};

const ease = [0.22, 1, 0.36, 1] as const;
const entree = (delai: number) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay: delai, ease },
});

export default function Hero({ onOpen }: { onOpen: (k: UniversKey) => void }) {
  const [survol, setSurvol] = useState<UniversKey | null>(null);
  const actif = univers.find((u) => u.key === survol);
  const pose = actif ? actif.pose : POSE_ACCUEIL;

  return (
    <section id="accueil" className={s.hero}>
      <div className={s.piece} aria-hidden="true">
        <div className={s.lumiere} />
        <div className={`${s.fenetre} ${s.f1}`} />
        <div className={`${s.fenetre} ${s.f2}`} />
        <svg className={s.plante} viewBox="0 0 120 200">
          <path d="M60 200V90M60 120C40 100 20 104 8 92c18-6 36-2 52 22M60 104c14-22 34-28 52-26-10 14-30 22-52 26M60 140c-22-6-38 2-50-8 18-10 38-6 50 8M60 92c-6-24 2-46 18-60 4 22-4 44-18 60" />
        </svg>
        <svg className={`${s.plante} ${s.plante2}`} viewBox="0 0 120 200">
          <path d="M60 200V100M60 130C38 116 22 120 10 108c20-4 36 2 50 22M60 112c16-20 34-24 50-20-12 12-30 18-50 20M60 100c-4-26 6-46 22-58 2 24-8 44-22 58" />
        </svg>
      </div>

      <div className={s.contenu}>
        <div className={s.texte}>
          <motion.p className={s.surtitre} {...entree(0.05)}>
            <span>Cybersécurité · Gouvernance · Résilience</span>
          </motion.p>
          <motion.h1 className={s.accroche} {...entree(0.15)}>
            <span className={s.ligneFine}>La sécurité des systèmes</span>
            <span className={s.ligneFine}>d'information,</span>
            <span className={s.ligneForte}>de la politique</span>
            <span className={s.ligneScript}>
              jusqu'au terrain<span className={s.point}>.</span>
              <svg className={s.trait} viewBox="0 0 300 20" aria-hidden="true">
                <motion.path d="M4 14C70 6 170 4 296 9" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
                  transition={{ duration: 1, delay: 0.9, ease }} />
              </svg>
            </span>
          </motion.h1>
          <motion.p className={s.presentation} {...entree(0.35)}>
            <strong>Ingénieure cybersécurité,</strong> je travaille sur des sujets de gouvernance, de gestion des risques et
            de sécurité opérationnelle. J'aime comprendre les environnements, structurer les démarches SSI et accompagner
            leur mise en œuvre, en tenant compte des contraintes et des réalités du terrain.
          </motion.p>
          <motion.div className={s.actions} {...entree(0.5)}>
            <a href="#parcours" className={s.boutonPlein}><FlecheBas width={18} height={18} />Découvrir mon parcours</a>
            <a href="#expertises" className={s.boutonLecture}>
              <span className={s.rond}><Lecture width={16} height={16} /></span>Voir mon univers
            </a>
          </motion.div>
        </div>

        <div className={s.scene} onMouseLeave={() => setSurvol(null)}>
          <motion.svg className={s.orbites} viewBox="0 0 900 620" aria-hidden="true"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.4, delay: 0.4 }}>
            <defs>
              <filter id="lueur" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="3" result="b" />
                <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
              </filter>
            </defs>
            <ellipse className={`${s.orbite} ${s.oLavande} ${actif && (actif.key === 'gouvernance' || actif.key === 'resilience') ? s.oActive : ''}`}
              cx="450" cy="230" rx="430" ry="120" transform="rotate(-6 450 230)" filter="url(#lueur)" />
            <ellipse className={`${s.orbite} ${s.oPeche} ${actif && (actif.key === 'risques' || actif.key === 'technique') ? s.oActive : ''}`}
              cx="460" cy="345" rx="440" ry="105" transform="rotate(-9 460 345)" filter="url(#lueur)" />
            <circle className={s.perle} cx="282" cy="303" r="5" />
            <circle className={s.perle} cx="686" cy="335" r="6" />
            <circle className={`${s.perle} ${s.perleLavande}`} cx="842" cy="180" r="4" />
          </motion.svg>

          <div className={s.bureau} aria-hidden="true">
            <div className={s.ordinateur}><div className={s.ecran} /></div>
          </div>

          <div className={s.personnage}>
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.img
                key={pose.src}
                src={pose.src}
                alt={pose.alt}
                width={pose.w}
                height={pose.h}
                style={{ height: `${(pose.h / 461) * 100}%` }}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
              />
            </AnimatePresence>
          </div>

          {univers.map((u, i) => {
            const Icone = ICONES[u.key];
            return (
              <motion.button
                key={u.key}
                type="button"
                className={`${s.carteVerre} ${CARTE_CLASSE[u.key]} ${survol === u.key ? s.carteActive : ''}`}
                style={{ '--c': u.color } as React.CSSProperties}
                onMouseEnter={() => setSurvol(u.key)}
                onFocus={() => setSurvol(u.key)}
                onBlur={() => setSurvol(null)}
                onClick={() => onOpen(u.key)}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.8 + i * 0.12, ease }}
              >
                <Icone className={s.icone} width={34} height={34} />
                <span className={s.carteNom}>{u.name}</span>
                <span className={s.carteTags}>{u.tags}</span>
              </motion.button>
            );
          })}
        </div>
      </div>

      <div className={s.rangee}>
        {univers.map((u, i) => (
          <motion.a
            key={u.key}
            href="#expertises"
            onClick={(e) => { e.preventDefault(); onOpen(u.key); }}
            className={s.carteUnivers}
            style={{ '--c': u.color } as React.CSSProperties}
            onMouseEnter={() => setSurvol(u.key)}
            onMouseLeave={() => setSurvol(null)}
            {...entree(0.6 + i * 0.08)}
          >
            <img src={u.image} alt="" className={s.cartePhoto} style={{ objectPosition: u.imagePosition }} />
            <span className={s.carteTexte}>
              <span className={s.numero}>0{i + 1} —</span>
              <span className={s.titreCarte}>{u.name}</span>
              <span className={s.tagline}>{u.tagline}</span>
            </span>
            <span className={s.flecheRonde} aria-hidden="true"><Fleche width={20} height={20} /></span>
          </motion.a>
        ))}
      </div>

      <div className={s.bandeau}>
        <Pouls className={s.pouls} />
        <span className={s.devise}>Apprendre · Partager · Avancer</span>
        <span className={s.filet} aria-hidden="true" />
        <span className={s.reseaux}>
          <a href={CONTACT.linkedin} aria-label="LinkedIn" rel="noopener"><LinkedIn /></a>
          <a href={CONTACT.github} aria-label="GitHub" rel="noopener"><GitHub /></a>
          <a href={`mailto:${CONTACT.email}`} aria-label="Envoyer un e-mail"><Mail /></a>
        </span>
      </div>

      <a href="#parcours" className={s.defilement} aria-label="Défiler vers la suite">
        <span className={s.pointActif} />
        <span className={s.ligneVerticale} />
        <span className={s.petitRond} /><span className={s.petitRond} /><span className={s.petitRond} />
        <span className={s.motScroll}>Scroll</span>
        <FlecheBas width={14} height={14} />
      </a>
    </section>
  );
}
