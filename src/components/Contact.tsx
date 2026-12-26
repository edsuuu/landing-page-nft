import { useState } from 'react';
import { useReveal } from '../useReveal';
import { Button } from './Button';

export function Contact() {
  const [isNoticeVisible, setIsNoticeVisible] = useState(false);
  const contentRef = useReveal<HTMLDivElement>();

  return (
    <section id="contato" className="contact-backdrop">
      <div ref={contentRef} className="reveal shell flex flex-col items-center py-section">
        <h2 className="max-w-[22ch] text-center font-display text-title font-bold text-balance">
          Pronto para o próximo lançamento de NFT?
        </h2>

        <form
          className="mt-10 w-full max-w-160 md:mt-12"
          onSubmit={(event) => {
            event.preventDefault();
            setIsNoticeVisible(true);
          }}
        >
          <label htmlFor="email" className="font-semibold">
            Seu e-mail
          </label>
          <div className="mt-2 flex flex-col gap-3 sm:flex-row">
            <input
              id="email"
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="Digite seu E-mail"
              className="min-h-13 min-w-0 rounded-xl border border-haze bg-black/40 px-4 placeholder:text-haze sm:flex-1"
              onChange={() => setIsNoticeVisible(false)}
            />
            <Button type="submit" className="min-h-13 sm:px-8">
              Enviar Email
            </Button>
          </div>
          <p role="status" className="mt-4 min-h-12 text-ice">
            {isNoticeVisible && 'Página de demonstração: o envio ainda não está ligado.'}
          </p>
        </form>
      </div>
    </section>
  );
}
