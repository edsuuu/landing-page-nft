import { About } from './components/About';
import { Collection } from './components/Collection';
import { Creators } from './components/Creators';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';

export function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Creators />
        <Collection />
        <About />
      </main>
    </>
  );
}
