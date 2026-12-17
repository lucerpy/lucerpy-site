'use client';

import { useRef, useState } from 'react';
import Button from '@/components/Button/Button';
import { submitHubspotForm, HUBSPOT_FORMS, emailValido, semConexao } from '@/lib/hubspot';
import { buildWhatsAppUrl } from '@/lib/whatsapp';
import styles from './page.module.css';

const FORM_ERROR_WHATSAPP_MESSAGE = 'Olá! Tentei preencher o formulário do site mas não consegui enviar. Gostaria de falar sobre o meu projeto.';

export default function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [honeypot, setHoneypot] = useState('');
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error | offline
  const [erros, setErros] = useState({});
  const enviando = useRef(false); // o estado só muda no próximo desenho: a trava contra envio duplo é a ref
  const [enviado, setEnviado] = useState(null); // o que foi escrito e a altura do formulário, para o bloco de sucesso
  const voltou = useRef(false);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErros((prev) => ({ ...prev, [name]: undefined }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (enviando.current) return;
    const formulario = event.currentTarget;

    // Bots tend to auto-fill every field, including ones a real visitor
    // never sees - if this one has a value, silently drop the submission.
    const altura = formulario.offsetHeight;
    if (honeypot) {
      setEnviado({ ...form, altura });
      setStatus('sent');
      return;
    }

    const faltas = {};
    if (!form.name.trim()) faltas.name = 'Escreva o seu nome.';
    if (!form.email.trim()) faltas.email = 'Escreva o seu e-mail.';
    else if (!emailValido(form.email)) faltas.email = 'E-mail incompleto. Exemplo: nome@empresa.com.br';
    if (!form.message.trim()) faltas.message = 'Escreva a sua mensagem.';
    setErros(faltas);
    const primeiro = Object.keys(faltas)[0];
    if (primeiro) {
      setStatus('idle');
      formulario.elements[primeiro].focus();
      return;
    }

    enviando.current = true;
    setStatus('sending');
    try {
      await submitHubspotForm(HUBSPOT_FORMS.contact, {
        firstname: form.name,
        email: form.email,
        message: form.message,
      });
      setEnviado({ ...form, altura });
      setStatus('sent');
      setForm({ name: '', email: '', message: '' });
    } catch (erro) {
      setStatus(semConexao(erro) ? 'offline' : 'error');
    } finally {
      enviando.current = false;
    }
  }

  const campo = (nome) => ({
    name: nome,
    id: nome,
    value: form[nome],
    onChange: handleChange,
    readOnly: status === 'sending',
    required: true,
    'aria-invalid': erros[nome] ? true : undefined,
    'aria-describedby': erros[nome] ? `erro-${nome}` : undefined,
  });
  const erro = (nome) => erros[nome] && <p id={`erro-${nome}`} className={styles.fieldError}>{erros[nome]}</p>;

  // o bloco entra no lugar do formulário: aparece inteiro abaixo do cabeçalho e o leitor de tela começa por ele
  function mostrar(bloco) {
    if (!bloco) return;
    bloco.focus({ preventScroll: true });
    // no celular o bloco sobe até o cabeçalho, para os botões não ficarem sob o do WhatsApp
    bloco.scrollIntoView({ block: window.innerWidth < 768 ? 'start' : 'nearest' });
  }

  function enviarOutra() {
    voltou.current = true;
    setStatus('idle');
  }

  if (status === 'sent') {
    return (
      <div
        className={`${styles.form} ${styles.sucesso}`}
        style={{ minHeight: enviado.altura }}
        ref={mostrar}
        tabIndex={-1}
        role="group"
        aria-labelledby="sucesso-titulo"
        aria-describedby="sucesso-frase"
      >
        <h2 id="sucesso-titulo" className={styles.sucessoTitulo}>Mensagem enviada</h2>
        <p id="sucesso-frase" className={styles.sucessoFrase}>Entraremos em contato em breve.</p>
        <dl className={styles.resumo}>
          {/* nome e e-mail lado a lado, como no formulário: o bloco fica na mesma altura */}
          <div className={styles.pair}>
            <div><dt>Nome</dt><dd>{enviado.name}</dd></div>
            <div><dt>E-mail</dt><dd>{enviado.email}</dd></div>
          </div>
          <div><dt>Mensagem</dt><dd className={styles.resumoTexto}>{enviado.message}</dd></div>
        </dl>
        <div className={styles.acoes}>
          <Button href="/projetos" variant="primary">Ver projetos</Button>
          <Button type="button" variant="secondary" onClick={enviarOutra}>Enviar outra</Button>
        </div>
      </div>
    );
  }

  return (
    <form
      className={styles.form}
      onSubmit={handleSubmit}
      noValidate
      ref={(el) => { if (el && voltou.current) { voltou.current = false; el.elements.name.focus(); } }}
    >
      <div className={styles.pair}>
        <div className={styles.field}>
          <label htmlFor="name">Nome</label>
          <input
            {...campo('name')}
            type="text"
            autoComplete="name"
            placeholder="seu nome"
          />
          {erro('name')}
        </div>
        <div className={styles.field}>
          <label htmlFor="email">E-mail</label>
          <input
            {...campo('email')}
            type="email"
            autoComplete="email"
            placeholder="seu@email.com"
          />
          {erro('email')}
        </div>
      </div>
      <div className={styles.field}>
        <label htmlFor="message">Mensagem</label>
        <textarea
          {...campo('message')}
          placeholder="conte um pouco sobre o seu projeto"
        />
        {erro('message')}
      </div>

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

      <Button type="submit" variant="primary" className={styles.send} aria-disabled={status === 'sending'}>
        {status === 'sending' ? 'Enviando...' : 'Enviar mensagem'}
      </Button>

      {/* sempre no HTML: o leitor de tela só anuncia o que muda dentro de uma região que já existia */}
      <div role="status">
        {status === 'sending' && <p className="sr-only">Enviando a mensagem.</p>}
        {(status === 'error' || status === 'offline') && (
          <p className={styles.formError}>
            {status === 'offline'
              ? 'Sem conexão com a internet. O que você escreveu continua aqui: confira a rede e envie de novo. Se preferir, fale pelo '
              : 'Não foi possível enviar agora. O que você escreveu continua aqui: tente de novo ou fale pelo '}
            <a href={buildWhatsAppUrl(FORM_ERROR_WHATSAPP_MESSAGE)} target="_blank" rel="noopener noreferrer">WhatsApp</a>.
          </p>
        )}
      </div>
    </form>
  );
}
