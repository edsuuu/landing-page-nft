import { BiLogoFacebook, BiLogoInstagram, BiLogoWhatsapp, BiLogoYoutube } from 'react-icons/bi';
import logo from '../assets/logo.svg';

const socials = [
  { name: 'WhatsApp', Icon: BiLogoWhatsapp },
  { name: 'Facebook', Icon: BiLogoFacebook },
  { name: 'Instagram', Icon: BiLogoInstagram },
  { name: 'YouTube', Icon: BiLogoYoutube },
];

const columns = [
  { title: 'Marketplace', links: ['Explorar', 'NFT', 'Colecionáveis', 'Realidade virtual'] },
  { title: 'Recursos', links: ['Centro de ajuda', 'Parceiros', 'Blog', 'Boletim de Notícias'] },
  { title: 'Empresa', links: ['Sobre nós', 'Carreiras', 'Apoiar', 'Boletim de Notícias'] },
];

const linkClass = 'inline-flex min-h-11 min-w-11 items-center underline-offset-4 hover:underline';

export function Footer() {
  return (
    <footer className="border-t border-white/30">
      <div className="shell grid gap-x-16 gap-y-12 pt-12 pb-10 md:pt-16 lg:grid-cols-[2fr_3fr] xl:gap-x-32">
        <div>
          <img src={logo} alt="" width="64" height="64" loading="lazy" decoding="async" />
          <p className="mt-6 max-w-[26rem] text-lead text-balance">Mercado NFT incrível, autêntico e único criação digital.</p>
          <ul className="mt-6 flex gap-4">
            {socials.map(({ name, Icon }) => (
              <li key={name}>
                <a
                  href="#"
                  aria-label={name}
                  className="grid size-12 place-items-center rounded-full border-2 border-iris text-iris transition-colors hover:bg-iris hover:text-night"
                >
                  <Icon size={26} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="grid gap-x-8 gap-y-8 sm:grid-cols-3">
          {columns.map(({ title, links }) => (
            <div key={title}>
              <h2 className="font-display text-xl font-bold md:text-2xl">{title}</h2>
              <ul className="mt-2 grid grid-cols-2 gap-x-4 sm:mt-4 sm:grid-cols-1">
                {links.map((link) => (
                  <li key={link}>
                    <a href="#" className={linkClass}>
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="shell flex flex-col gap-x-10 gap-y-2 pb-8 text-haze lg:flex-row lg:items-center">
        <p className="text-balance lg:mr-auto">Copyright 2022 safira, todos os direitos reservados.</p>
        <a href="#" className={linkClass}>
          Política de Privacidade
        </a>
        <a href="#" className={linkClass}>
          Termos &amp; Condições
        </a>
      </div>
    </footer>
  );
}
