import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Header from './components/Header';
import Hero from './components/Hero';
import Expertises from './components/Expertises';
import type { UniversKey } from './content/univers';

export default function App() {
  const [selected, setSelected] = useState<UniversKey>('gouvernance');

  const openUnivers = (key: UniversKey) => {
    setSelected(key);
    document.getElementById('expertises')?.scrollIntoView();
  };

  return (
    <MotionConfig reducedMotion="user">
      <a className="lien-evitement" href="#contenu">Aller au contenu</a>
      <Header />
      <main id="contenu">
        <Hero onOpen={openUnivers} />
        <Expertises selected={selected} onSelect={setSelected} />
      </main>
    </MotionConfig>
  );
}
