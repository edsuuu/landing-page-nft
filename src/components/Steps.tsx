import bag from '../assets/bolsa.svg';
import wallet from '../assets/carteira.svg';
import gallery from '../assets/galeria.svg';
import curve from '../assets/linha.svg';
import shapes from '../assets/triangulo.svg';
import { useReveal } from '../useReveal';
import { SectionTitle } from './SectionTitle';

const steps = [
  {
    icon: wallet,
    title: 'Configure sua carteira',
    text: (
      <>
        Depois de configurar sua carteira preferida, <span className="whitespace-nowrap">conecte-a</span> ao OpenSea
        clicando no ícone da carteira no canto superior direito. Saiba mais sobre as carteiras que apoiamos.
      </>
    ),
  },
  {
    icon: bag,
    title: 'Crie sua coleção',
    text: 'Clique em Minhas coleções e configure sua coleção. Adicione links sociais, uma descrição, imagens de perfil e banner e defina uma taxa de vendas secundária.',
  },
  {
    icon: gallery,
    title: 'Adicione seus NFTs',
    text: 'Carregue seu trabalho (imagem, vídeo, áudio ou arte 3D), adicione um título e uma descrição e personalize seus NFTs com propriedades, estatísticas e conteúdo desbloqueável.',
  },
  {
    icon: shapes,
    title: 'Liste-os para venda',
    text: 'Escolha entre leilões, listagens de preço fixo e listagens de preços decrescentes. Você escolhe como deseja vender seus NFTs e nós ajudamos você a vendê-los!',
  },
];

export function Steps() {
  const listRef = useReveal<HTMLOListElement>();

  return (
    <section id="passos" className="pt-section">
      <div className="shell">
        <SectionTitle>Crie e venda seus NFTs</SectionTitle>

        <ol
          ref={listRef}
          className="reveal mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4 lg:gap-x-6 xl:gap-x-12"
        >
          {steps.map(({ icon, title, text }, index) => (
            <li key={title}>
              <div className="flex items-center gap-4">
                <span className="bg-linear-to-b from-lilac to-iris bg-clip-text font-display text-5xl font-bold text-transparent lg:text-6xl">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span aria-hidden="true" className="h-0.5 flex-1 bg-linear-to-r from-iris to-iris/15" />
                <img src={icon} alt="" width="64" height="64" loading="lazy" decoding="async" className="size-14 lg:size-16" />
              </div>
              <h3 className="mt-6 text-xl font-bold tracking-tight xl:text-2xl">{title}</h3>
              <p className="mt-3 max-w-[34rem] leading-relaxed text-pretty">{text}</p>
            </li>
          ))}
        </ol>
      </div>

      <img src={curve} alt="" width="1440" height="56" loading="lazy" decoding="async" className="mt-section h-8 w-full md:h-14" />
    </section>
  );
}
