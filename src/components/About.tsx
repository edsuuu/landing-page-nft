import market from '../assets/market.svg';
import money from '../assets/money.svg';
import protection from '../assets/protection.svg';
import secure from '../assets/secure.svg';
import { useReveal } from '../useReveal';
import { SectionTitle } from './SectionTitle';

const benefits = [
  { icon: market, title: 'Mercado', glow: 'bg-glow-amber' },
  { icon: money, title: 'Dinheiro Protegido', glow: 'bg-glow-ember' },
  { icon: protection, title: 'Proteção de dados', glow: 'bg-glow-azure' },
  { icon: secure, title: 'Rápido & Seguro', glow: 'bg-glow-jade' },
];

export function About() {
  const textRef = useReveal<HTMLDivElement>();
  const gridRef = useReveal<HTMLUListElement>();

  return (
    <section id="sobre" className="py-section">
      <div className="about-panel mr-gutter grid items-center gap-12 rounded-r-[3.5rem] border-2 border-l-0 border-white bg-black/88 py-12 pr-5 md:rounded-r-[9rem] md:py-16 md:pr-16 lg:grid-cols-2 lg:pr-20 xl:gap-20 xl:rounded-r-[18.75rem] xl:pr-36">
        <div>
          <SectionTitle>Porque escolher-nos?</SectionTitle>
          <div ref={textRef} className="reveal mt-10 max-w-[38rem] space-y-6 text-lead text-mint">
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam orci lacus, tempor nec accumsan ac,
              luctus ut sem. Mauris pretium lacus eget vulputate rhoncus. Vivamus egestas, orci eu lobortis pulvinar.
            </p>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam orci lacus, tempor nec accumsan ac,
              luctus ut sem.
            </p>
          </div>
        </div>

        <ul ref={gridRef} className="reveal grid w-full grid-cols-2 gap-3 sm:gap-6 lg:max-w-130 lg:justify-self-end">
          {benefits.map(({ icon, title, glow }) => (
            <li
              key={title}
              className="relative isolate flex min-h-40 flex-col items-center justify-center gap-4 rounded-2xl border border-white/18 bg-white/15 p-3 text-center sm:min-h-52 sm:gap-6"
            >
              <span
                aria-hidden="true"
                className={`absolute top-2 -z-10 size-20 rounded-full opacity-75 blur-[2.5rem] sm:size-28 ${glow}`}
              />
              <img src={icon} alt="" width="62" height="62" loading="lazy" decoding="async" className="size-13 sm:size-16" />
              <h3 className="text-ice sm:text-xl">{title}</h3>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
