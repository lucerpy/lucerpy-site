'use client';

import { useRef, useState } from 'react';
import Button from '@/components/Button/Button';
import { submitHubspotForm, HUBSPOT_FORMS, emailValido, semConexao } from '@/lib/hubspot';
import styles from './page.module.css';

export default function NewsletterForm() {
  const [email, setEmail] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error | offline
  const [erro, setErro] = useState('');
  const enviando = useRef(false); // trava contra envio duplo

  async function handleSubmit(event) {
    event.preventDefault();
    if (enviando.current) return;
    const campo = event.currentTarget.elements.email;

    if (honeypot) {
      setStatus('sent');
      return;
    }

    if (!emailValido(email)) {
      setErro(email.trim() ? 'E-mail incompleto. Exemplo: nome@empresa.com.br' : 'Escreva o seu e-mail.');
      setStatus('idle');
      campo.focus();
      return;
    }

    enviando.current = true;
    setStatus('sending');
    try {
      await submitHubspotForm(HUBSPOT_FORMS.newsletter, { email });
      setStatus('sent');
      setEmail('');
    } catch (falha) {
      setStatus(semConexao(falha) ? 'offline' : 'error');
    } finally {
      enviando.current = false;
    }
  }

  if (status === 'sent') {
    return <p className={styles.newsletterSuccess} role="status" tabIndex={-1} ref={(el) => el?.focus()}>Inscrição confirmada! Fique de olho no seu e-mail.</p>;
  }

  return (
    <form
      className={styles.newsletterForm}
      onSubmit={handleSubmit}
      noValidate
    >
      <input
        type="email"
        name="email"
        autoComplete="email"
        placeholder="Seu melhor e-mail"
        aria-label="Seu e-mail"
        className={styles.input}
        value={email}
        onChange={(event) => { setEmail(event.target.value); setErro(''); }}
        readOnly={status === 'sending'}
        required
        aria-invalid={erro ? true : undefined}
        aria-describedby={erro ? 'erro-newsletter' : undefined}
      />

      <input
        type="text"
        name="company"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        value={honeypot}
        onChange={(event) => setHoneypot(event.target.value)}
        style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px', opacity: 0 }}
      />

      <Button type="submit" variant="primary" aria-disabled={status === 'sending'}>
        {status === 'sending' ? 'Enviando...' : 'Assinar newsletter'}
      </Button>

      {erro && <p id="erro-newsletter" className={styles.newsletterError}>{erro}</p>}

      {/* sempre no HTML, para o leitor de tela anunciar a mudança */}
      <div role="status" className={styles.newsletterStatus}>
        {status === 'sending' && <p className="sr-only">Enviando a inscrição.</p>}
        {status === 'offline' && <p className={styles.newsletterError}>Sem conexão com a internet. Confira a rede e tente de novo.</p>}
        {status === 'error' && <p className={styles.newsletterError}>Não foi possível concluir a inscrição agora. Tente de novo em instantes.</p>}
      </div>
    </form>
  );
}
