import ancient from '../assets/ancient.webp';
import eth from '../assets/eth.svg';
import godOfWar from '../assets/godofwar.webp';
import lostInSpace from '../assets/lostinspace.webp';
import watchers from '../assets/watchers.webp';
import { useReveal } from '../useReveal';
import { Button } from './Button';
import { SectionTitle } from './SectionTitle';

const items = [
  {
    image: ancient,
    alt: 'Busto de estátua clássica em metal azul e rosa',
    name: 'Ancient Ones',
    price: '5.0 ETH',
    offset: '-translate-y-4 md:-translate-y-10',
  },
  {
    image: godOfWar,
    alt: 'Personagem de capacete, máscara e capa escura',
    name: 'God of War',
    price: '7.0 ETH',
    offset: 'translate-y-2.5',
  },
  {
    image: lostInSpace,
    alt: 'Astronauta coberto de cristais verdes',
    name: 'Lost In Space',
    price: '3.0 ETH',
    offset: 'md:translate-x-7',
  },
  {
    image: watchers,
    alt: 'Figura roxa com a cabeça em forma de gota cobrindo os olhos',
    name: 'The Watchers',
    price: '3.2 ETH',
    offset: 'translate-y-6 md:translate-y-12',
  },
];

export function Collection() {
  const textRef = useReveal<HTMLDivElement>();
  const gridRef = useReveal<HTMLUListElement>();

  return (
    <section id="colecao" className="collection-backdrop">
      <div className="shell grid items-center gap-x-16 gap-y-16 py-section lg:grid-cols-[1.15fr_0.85fr] xl:gap-x-24">
        <div className="lg:order-last">
          <SectionTitle>Última coleção NFT</SectionTitle>
          <div ref={textRef} className="reveal mt-10 lg:mt-14">
            <p className="max-w-[34rem] text-lead text-mint">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam orci lacus, tempor nec accumsan ac,
              luctus ut sem. Mauris pretium lacus eget vulputate rhoncus.
            </p>
            <Button className="mt-8 lg:mt-12">Ver todos Coletores</Button>
          </div>
        </div>

        <ul
          ref={gridRef}
          className="reveal mx-auto grid w-full max-w-160 lg:mx-0 grid-cols-2 gap-x-4 gap-y-8 pt-4 pb-6 md:gap-x-14 md:gap-y-10 md:pt-10 md:pb-12"
        >
          {items.map(({ image, alt, name, price, offset }) => (
            <li key={name} className={`nft-frame ${offset}`}>
              <img src={image} alt={alt} width="193" height="193" loading="lazy" decoding="async" className="aspect-square h-auto w-full" />
              <h3 className="mt-3 font-semibold md:mt-4 md:text-xl">{name}</h3>
              <p className="mt-1 flex items-center gap-2.5 md:mt-2 md:text-lg">
                <img src={eth} alt="" width="15" height="24" loading="lazy" decoding="async" />
                {price}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
