import { Reveal } from './Reveal';
import { contactLinks, whatsappUrl } from '../data/content';
import './InsertCoin.css';

const credits = contactLinks.filter((link) => !link.href.includes('wa.me'));

export function InsertCoin() {
  return (
    <section id="insert-coin" className="insert-coin" aria-labelledby="insert-coin-title">
      <Reveal>
        <p className="ic-kicker">CONVERSA INICIAL</p>
        <h2 className="ic-title" id="insert-coin-title">CONTATO</h2>
        <p className="ic-lede">
          O que sua equipe precisa melhorar? Me conte como o processo funciona hoje e quais ferramentas vocês usam. Pode começar com um exemplo.
        </p>

        <a
          className="ic-cta"
          href={whatsappUrl} data-umami-event="whatsapp_InsertCoin"
          target="_blank"
          rel="noopener noreferrer"
        >
          <span className="coin-ico" aria-hidden="true" />
          FALAR NO WHATSAPP
        </a>

        <div className="ic-credits">
          <span className="ic-credits-label">OU POR AQUI</span>
          {credits.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target={link.href.startsWith('http') ? '_blank' : undefined}
              rel="noopener"
            >
              {link.icon} {link.label}
            </a>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
