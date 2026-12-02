import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { realisations, type Realisation } from '../content/realisations';
import { univers, type UniversKey } from '../content/univers';
import { Fleche } from './Icones';
import s from './Realisations.module.css';

const couleur = (k: UniversKey) => univers.find((u) => u.key === k)!.color;
const nom = (k: UniversKey) => univers.find((u) => u.key === k)!.name;

interface Props {
  filtre: UniversKey | null;
  onFiltre: (k: UniversKey | null) => void;
}

export default function Realisations({ filtre, onFiltre }: Props) {
  const [ouverte, setOuverte] = useState<Realisation | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const liste = realisations.filter((r) => !filtre || r.univers.includes(filtre));

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (ouverte && !d.open) d.showModal();
    if (!ouverte && d.open) d.close();
  }, [ouverte]);

  return (
    <section id="realisations" className={s.section}>
      <div className="conteneur">
        <div className={s.entete}>
          <div>
            <h2 className={s.titre}>Réalisations</h2>
            <p className={s.intro}>
              Une sélection de missions. Les organisations sont décrites par leur secteur, sans information confidentielle.
            </p>
          </div>
          <div className={s.filtres} role="group" aria-label="Filtrer par univers">
            <button type="button" aria-pressed={!filtre} onClick={() => onFiltre(null)}>Toutes</button>
            {univers.map((u) => (
              <button key={u.key} type="button" aria-pressed={filtre === u.key}
                style={{ '--c': u.color } as React.CSSProperties} onClick={() => onFiltre(u.key)}>
                {u.name}
              </button>
            ))}
          </div>
        </div>

        <ul className={s.liste}>
          <AnimatePresence initial={false} mode="popLayout">
            {liste.map((r) => (
              <motion.li key={r.id} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}>
                <button type="button" className={s.ligne} onClick={() => setOuverte(r)}
                  style={{ '--c': couleur(r.univers[0]) } as React.CSSProperties}>
                  <span className={s.points} aria-hidden="true">
                    {r.univers.map((k) => <span key={k} style={{ background: couleur(k) }} />)}
                  </span>
                  <span className={s.ligneTitre}>{r.titre}</span>
                  <span className={s.ligneCadre}>{r.cadre}</span>
                  <span className={s.ligneAnnee}>{r.annee}</span>
                  <span className={s.ligneFleche} aria-hidden="true"><Fleche width={18} height={18} /></span>
                </button>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      </div>

      <dialog ref={dialog} className={s.fiche} onClose={() => setOuverte(null)}
        onClick={(e) => { if (e.target === dialog.current) setOuverte(null); }}
        aria-labelledby="fiche-titre">
        {ouverte && (
          <article className={s.ficheContenu} style={{ '--c': couleur(ouverte.univers[0]) } as React.CSSProperties}>
            <button type="button" className={s.fermer} onClick={() => setOuverte(null)} aria-label="Fermer la fiche">×</button>
            <p className={s.ficheUnivers}>
              {ouverte.univers.map((k) => (
                <span key={k} style={{ '--c': couleur(k) } as React.CSSProperties}>{nom(k)}</span>
              ))}
            </p>
            <h3 id="fiche-titre" className={s.ficheTitre}>{ouverte.titre}</h3>
            <p className={s.ficheCadre}>{ouverte.cadre}, {ouverte.annee}</p>
            <div className={s.rubriques}>
              <section><h4>Contexte</h4><p>{ouverte.contexte}</p></section>
              <section><h4>Problématique</h4><p>{ouverte.problematique}</p></section>
              <section><h4>Mon intervention</h4><p>{ouverte.intervention}</p></section>
              <section className={s.large}>
                <h4>Démarche adoptée</h4>
                <ul>{ouverte.demarche.map((d) => <li key={d}>{d}</li>)}</ul>
              </section>
              <section className={s.large}>
                <h4>Résultats et livrables</h4>
                <ul>{ouverte.resultats.map((d) => <li key={d}>{d}</li>)}</ul>
              </section>
            </div>
          </article>
        )}
      </dialog>
    </section>
  );
}
