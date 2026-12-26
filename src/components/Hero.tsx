import hand from '../assets/hand.webp';
import play from '../assets/play.svg';
import { useReveal } from '../useReveal';

export function Hero() {
  const demoRef = useReveal<HTMLDivElement>();

  return (
    <section id="inicio" className="hero-backdrop mb-section overflow-clip">
      <div className="shell grid gap-x-12 gap-y-10 pt-14 pb-24 md:pt-20 lg:grid-cols-[1.15fr_0.85fr] lg:grid-rows-[auto_auto] lg:gap-y-14 lg:pt-0 lg:pb-12">
        <div className="relative z-1 lg:self-end lg:pt-14 xl:pt-0">
          <h1 className="bg-linear-to-b from-lilac to-iris bg-clip-text font-display text-hero font-bold text-balance text-transparent">
            Tenha Calma &amp; Colete suas NFTs.
          </h1>
          <p className="mt-6 max-w-[38rem] text-lead lg:mt-8">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam orci lacus, tempor nec accumsan ac, luctus
            ut sem. Mauris pretium lacus eget vulputate rhoncus. Vivamus egestas, orci eu lobortis pulvinar.
          </p>
        </div>

        <div className="hero-glow relative mx-auto w-full max-w-md lg:row-span-2 lg:mr-0 lg:max-w-[36rem]">
          <img
            src={hand}
            alt="Mão de metal líquido com reflexos em azul, rosa e laranja"
            width="555"
            height="783"
            fetchPriority="high"
            className="hero-hand relative h-auto w-full"
          />
        </div>

        <div ref={demoRef} className="reveal relative z-1 flex items-center gap-5 lg:self-start">
          <img src={play} alt="" width="36" height="40" className="shrink-0 drop-shadow-[0_2px_10px_rgb(255_255_255/0.3)]" />
          <div>
            <h2 className="text-xl font-bold">Vamos começar!</h2>
            <p className="mt-1 max-w-[21rem] text-balance">Assista a este rápido vídeo de demonstração para ver como começar.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
