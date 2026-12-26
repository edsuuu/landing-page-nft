import { useEffect, useRef, useState } from 'react';
import { BiMenu, BiX } from 'react-icons/bi';
import logo from '../assets/logo.svg';
import { Button } from './Button';

const links = [
  { href: '#criadores', label: 'Criadores' },
  { href: '#colecao', label: 'Coleção' },
  { href: '#sobre', label: 'Sobre' },
  { href: '#contato', label: 'Contato' },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;

      setIsOpen(false);
      toggleRef.current?.focus();
    };

    document.addEventListener('keydown', closeOnEscape);

    return () => document.removeEventListener('keydown', closeOnEscape);
  }, [isOpen]);

  return (
    <header
      className="sticky top-0 z-10 border-b border-white/30 bg-night/80 backdrop-blur-md"
      onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setIsOpen(false);
      }}
    >
      <nav aria-label="Principal" className="shell flex h-18 items-center justify-between md:h-20">
        <a href="#inicio" className="grid size-11 place-items-center" onClick={() => setIsOpen(false)}>
          <img src={logo} alt="Início" width="42" height="42" />
        </a>

        <button
          ref={toggleRef}
          type="button"
          className="-mr-2 grid size-11 cursor-pointer place-items-center md:hidden"
          aria-label={isOpen ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={isOpen}
          aria-controls="menu"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <BiX size={32} aria-hidden="true" /> : <BiMenu size={32} aria-hidden="true" />}
        </button>

        <div
          id="menu"
          className={`${isOpen ? 'block' : 'hidden'} absolute inset-x-0 top-full max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-b border-white/30 bg-dusk pb-8 md:static md:flex md:flex-1 md:items-center md:justify-end md:overflow-visible md:border-0 md:bg-transparent md:pb-0`}
        >
          <ul className="md:mx-auto md:flex md:gap-2 lg:gap-6 xl:absolute xl:left-1/2 xl:-translate-x-1/2">
            {links.map(({ href, label }) => (
              <li key={href} className="border-b border-white/15 md:border-0">
                <a
                  href={href}
                  className="nav-link flex min-h-15 items-center px-gutter text-lg max-md:-outline-offset-4 md:min-h-11 md:px-3"
                  onClick={() => setIsOpen(false)}
                >
                  <span>{label}</span>
                </a>
              </li>
            ))}
          </ul>
          <div className="flex gap-3 px-gutter pt-6 md:p-0">
            <Button className="flex-1 md:flex-none lg:min-w-30">Login</Button>
            <Button className="flex-1 md:flex-none lg:min-w-30">Register</Button>
          </div>
        </div>
      </nav>
    </header>
  );
}
