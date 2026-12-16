import styles from './page.module.css';
import base from '../internas.module.css';
import ContactForm from './ContactForm';
import { Mail, MessageCircle, AtSign, MapPin, Clock } from 'lucide-react';
import { buildWhatsAppUrl } from '@/lib/whatsapp';

export const metadata = {
  title: 'Contato',
  description: 'Fale com a Lucerpy, agência digital em Indaiatuba que atende Campinas e região. Preencha o formulário ou entre em contato direto por e-mail e redes sociais.',
  alternates: {
    canonical: 'https://lucerpy.com.br/contato',
  },
  openGraph: {
    title: 'Contato | Lucerpy',
    description: 'Fale com a Lucerpy, agência digital em Indaiatuba que atende Campinas e região. Preencha o formulário ou entre em contato direto por e-mail e redes sociais.',
    url: 'https://lucerpy.com.br/contato',
  },
};

const info = [
  { label: 'E-mail', Icon: Mail, text: 'lucerpy@lucerpy.com.br', href: 'mailto:lucerpy@lucerpy.com.br' },
  { label: 'WhatsApp', Icon: MessageCircle, text: '+55 19 93629-6268', href: buildWhatsAppUrl(), external: true },
  { label: 'Instagram', Icon: AtSign, text: '@lucerpy.agencia', href: 'https://www.instagram.com/lucerpy.agencia/', external: true },
  { label: 'Localização', Icon: MapPin, text: 'Indaiatuba, SP — atendemos empresas de Campinas e região.' },
  { label: 'Tempo de resposta', Icon: Clock, text: 'Normalmente respondemos em até 1 dia útil.' },
];

export default function Contato() {
  return (
    <>
      <section className={styles.opening}>
        <div className="container">
          <h1 className={styles.question}>Qual é o seu projeto?</h1>
          <p className={styles.lead}>Conta pra gente o que você precisa. A primeira conversa é por nossa conta, sem compromisso.</p>
        </div>
      </section>

      <section className={styles.formSection}>
        <div className="container">
          <ContactForm />
        </div>
      </section>

      <section className={base.section}>
        <div className="container">
          <ul className={styles.contactInfo}>
            {info.map(({ label, Icon, text, href, external }) => (
              <li key={label} className={styles.infoItem}>
                <span className={styles.infoIcon}><Icon size={20} aria-hidden="true" /></span>
                <div>
                  <span className={styles.infoLabel}>{label}</span>
                  {href ? (
                    <a
                      href={href}
                      className={styles.infoLink}
                      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    >
                      {text}
                    </a>
                  ) : (
                    <p>{text}</p>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
