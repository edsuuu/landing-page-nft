import { About } from './components/About';
import { Collection } from './components/Collection';
import { Contact } from './components/Contact';
import { Creators } from './components/Creators';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { Steps } from './components/Steps';

export function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Creators />
        <Collection />
        <About />
        <Steps />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
