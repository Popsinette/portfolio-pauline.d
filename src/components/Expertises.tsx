import { useRef, type KeyboardEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { univers, type UniversKey } from '../content/univers';
import s from './Expertises.module.css';

interface Props {
  selected: UniversKey;
  onSelect: (k: UniversKey) => void;
  onVoir: (k: UniversKey) => void;
}

export default function Expertises({ selected, onSelect, onVoir }: Props) {
  const u = univers.find((x) => x.key === selected)!;
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKey = (e: KeyboardEvent, i: number) => {
    const delta = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (delta === undefined) return;
    e.preventDefault();
    const next = (i + delta + univers.length) % univers.length;
    onSelect(univers[next].key);
    tabs.current[next]?.focus();
  };

  return (
    <section id="expertises" className={s.section}>
      <div className="conteneur">
        <motion.div className={s.entete}
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}>
          <h2 className={s.titre}>Mes expertises</h2>
          <p className={s.intro}>
            Quatre dimensions du métier, qui se répondent : le cadre, l'anticipation, la capacité à tenir, et la mise en
            œuvre technique.
          </p>
        </motion.div>

        <div className={s.onglets} role="tablist" aria-label="Univers d'expertise">
          {univers.map((x, i) => (
            <button
              key={x.key}
              ref={(el) => { tabs.current[i] = el; }}
              type="button"
              role="tab"
              id={`onglet-${x.key}`}
              aria-controls="panneau-univers"
              aria-selected={x.key === selected}
              tabIndex={x.key === selected ? 0 : -1}
              className={s.onglet}
              style={{ '--c': x.color } as React.CSSProperties}
              onClick={() => onSelect(x.key)}
              onKeyDown={(e) => onKey(e, i)}
            >
              {x.name}
              {x.key === selected && <motion.span layoutId="onglet-actif" className={s.marqueur} />}
            </button>
          ))}
        </div>

        <div id="panneau-univers" role="tabpanel" aria-labelledby={`onglet-${u.key}`} className={s.scene}
          style={{ '--c': u.color } as React.CSSProperties}>
          <AnimatePresence initial={false}>
            <motion.img
              key={u.image}
              src={u.image}
              alt=""
              className={s.photo}
              style={{ objectPosition: u.imagePosition }}
              initial={{ opacity: 0, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
            />
          </AnimatePresence>
          <div className={s.voile} aria-hidden="true" />

          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={u.key} className={s.contenu}
              initial={{ opacity: 0, x: -18 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 12 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}>
              <h3 className={s.nom}>{u.name}</h3>
              <p className={s.description}>{u.description}</p>
              <ul className={s.sujets}>
                {u.subjects.map((sujet) => <li key={sujet}>{sujet}</li>)}
              </ul>
              <a href="#realisations" className={s.lien} onClick={(e) => { e.preventDefault(); onVoir(u.key); }}>Voir les réalisations liées</a>
            </motion.div>
          </AnimatePresence>

          <AnimatePresence mode="popLayout" initial={false}>
            <motion.img
              key={u.pose.src}
              src={u.pose.src}
              alt=""
              className={s.pose}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45, delay: 0.1 }}
            />
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
