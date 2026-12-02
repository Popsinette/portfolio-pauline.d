import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Header from './components/Header';
import Hero from './components/Hero';
import Parcours from './components/Parcours';
import Expertises from './components/Expertises';
import Realisations from './components/Realisations';
import Contact from './components/Contact';
import type { UniversKey } from './content/univers';

export default function App() {
  const [selected, setSelected] = useState<UniversKey>('gouvernance');
  const [filtre, setFiltre] = useState<UniversKey | null>(null);

  const ouvrirUnivers = (key: UniversKey) => {
    setSelected(key);
    document.getElementById('expertises')?.scrollIntoView();
  };
  const voirRealisations = (key: UniversKey) => {
    setFiltre(key);
    document.getElementById('realisations')?.scrollIntoView();
  };

  return (
    <MotionConfig reducedMotion="user">
      <a className="lien-evitement" href="#contenu">Aller au contenu</a>
      <Header />
      <main id="contenu">
        <Hero onOpen={ouvrirUnivers} />
        <Parcours />
        <Expertises selected={selected} onSelect={setSelected} onVoir={voirRealisations} />
        <Realisations filtre={filtre} onFiltre={setFiltre} />
      </main>
      <Contact />
    </MotionConfig>
  );
}
