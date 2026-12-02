import { useState } from 'react';
import { motion } from 'framer-motion';
import { CONTACT } from '../content/contact';
import assise from '../assets/poses/assise-ordinateur.webp';
import { GitHub, LinkedIn, Mail } from './Icones';
import { Monogramme } from './Header';
import s from './Contact.module.css';

export default function Contact() {
  const [copie, setCopie] = useState(false);

  const copier = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT.email);
      setCopie(true);
      setTimeout(() => setCopie(false), 2200);
    } catch { /* presse-papiers indisponible : le lien e-mail reste utilisable */ }
  };

  return (
    <>
      <section id="contact" className={s.section}>
        <div className={`conteneur ${s.grille}`}>
          <motion.div className={s.texte}
            initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6 }}>
            <h2 className={s.titre}>Contact</h2>
            <p className={s.intro}>
              Pour échanger sur une opportunité, un projet ou un sujet de sécurité, le plus simple est de m’écrire.
            </p>

            <div className={s.email}>
              <a href={`mailto:${CONTACT.email}`} className={s.emailLien}><Mail width={22} height={22} />{CONTACT.email}</a>
              <button type="button" className={s.copier} onClick={copier}>{copie ? 'Adresse copiée' : 'Copier l’adresse'}</button>
              <span className="sr-only" aria-live="polite">{copie ? 'Adresse e-mail copiée' : ''}</span>
            </div>

            <ul className={s.liens}>
              <li><a href={CONTACT.linkedin} rel="noopener"><LinkedIn width={20} height={20} />LinkedIn</a></li>
              <li><a href={CONTACT.github} rel="noopener"><GitHub width={20} height={20} />GitHub</a></li>
            </ul>
          </motion.div>

          <motion.div className={s.illustration} aria-hidden="true"
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0.1 }}>
            <span className={s.halo} />
            <img src={assise} alt="" width={299} height={488} loading="lazy" />
          </motion.div>
        </div>
      </section>

      <footer className={s.pied}>
        <div className={`conteneur ${s.piedBarre}`}>
          <span className={s.piedMarque}><Monogramme className={s.piedMono} />Pauline D., ingénieure cybersécurité</span>
          <span>Les organisations citées sont anonymisées.</span>
        </div>
      </footer>
    </>
  );
}
