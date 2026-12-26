import avatar from '../assets/avatar.webp';
import map from '../assets/map.webp';
import { useReveal } from '../useReveal';
import { Button } from './Button';
import { SectionTitle } from './SectionTitle';

export function Creators() {
  const mapRef = useReveal<HTMLDivElement>();

  return (
    <section id="criadores" className="shell flex flex-col items-center py-section">
      <SectionTitle>Top Criadores</SectionTitle>

      <div ref={mapRef} className="reveal relative mt-10 w-full md:mt-14">
        <img
          src={map}
          alt="Mapa-múndi com pontos ligados por linhas"
          width="1058"
          height="517"
          loading="lazy" decoding="async"
          className="h-auto w-full"
        />
        <CreatorCard />
      </div>

      <Button className="mt-10 md:mt-14">Ver Todos Coletores</Button>
    </section>
  );
}

function CreatorCard() {
  return (
    <article className="mx-auto mt-8 flex w-full max-w-90 items-center gap-4 rounded-2xl border-2 border-white bg-plum p-3 md:absolute md:bottom-0 md:left-[56%] md:mt-0 md:w-auto md:-translate-x-1/2 lg:gap-5 lg:p-4">
      <img src={avatar} alt="" width="100" height="100" loading="lazy" decoding="async" className="size-14 rounded-xl lg:size-16" />
      <div className="flex-1 whitespace-nowrap">
        <h3 className="text-lg font-bold">Wzard Dee</h3>
        <p>4.89 ETH</p>
      </div>
      <div className="border-l-2 border-white/70 px-4 text-center lg:px-5">
        <p className="text-lg font-bold">33</p>
        <p>Items</p>
      </div>
    </article>
  );
}
