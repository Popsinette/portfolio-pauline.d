import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { parcours } from '../content/parcours';
import s from './Parcours.module.css';

export default function Parcours() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] });
  const progression = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <section id="parcours" className={s.section}>
      <div className={`conteneur ${s.grille}`}>
        <div className={s.entete}>
          <h2 className={s.titre}>Mon parcours</h2>
          <p className={s.intro}>
            Une formation en informatique, puis la cybersécurité par l’alternance : deux ans comme RSSI avant de rejoindre
            le conseil en gouvernance, risques et conformité.
          </p>
          <p className={s.legende}>
            <span className={s.puceFormation} aria-hidden="true" /> Formation
            <span className={s.puceExperience} aria-hidden="true" /> Expérience
          </p>
        </div>

        <div ref={ref} className={s.frise}>
          <span className={s.rail} aria-hidden="true">
            <motion.span className={s.remplissage} style={{ scaleY: progression }} />
          </span>
          <ol className={s.liste}>
          {parcours.map((e) => (
            <motion.li
              key={e.titre}
              className={`${s.etape} ${e.majeur ? s.majeur : ''}`}
              data-type={e.type}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className={s.jalon} aria-hidden="true" />
              <p className={s.periode}>{e.periode}</p>
              <div className={s.bloc}>
                <h3 className={s.nom}>{e.titre}</h3>
                <p className={s.lieu}>
                  <span className="sr-only">{e.type === 'formation' ? 'Formation, ' : 'Expérience, '}</span>
                  {e.lieu}
                </p>
                <ul className={s.points}>
                  {e.points.map((p) => <li key={p}>{p}</li>)}
                </ul>
              </div>
            </motion.li>
          ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
