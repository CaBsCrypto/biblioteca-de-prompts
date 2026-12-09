import { useEffect, useState } from 'react';
import { ArrowUpRight, BookOpen, Braces, FileText } from 'lucide-react';
import { getChatGptListingUrl } from '../../router/publicSiteRoutes';
import { fillPromptVariables } from '../../utils/promptPreparation';
import { copyText } from '../../utils/clipboard';
import './chatgpt-landing.css';

const EXAMPLE_CODE = 'function duplicar(numero) {\n  return numero * 2;\n}';
const PILOT_MCP_URL = 'https://mcp-qa.biblioteca.browns.studio/api/mcp';
const EXAMPLE_TEMPLATE = 'Explica qué recibe esta función, qué devuelve y muestra un ejemplo de uso.\n\n{{codigo_software}}';

function PromptExample() {
  const [code, setCode] = useState(EXAMPLE_CODE);
  const [preparedCode, setPreparedCode] = useState('');
  const prepared = preparedCode === code && code.trim() !== '';
  const preview = prepared
    ? fillPromptVariables(EXAMPLE_TEMPLATE, { codigo_software: preparedCode })
    : EXAMPLE_TEMPLATE;

  return (
    <section className="chatgpt-example" id="ejemplo" aria-labelledby="ejemplo-titulo" tabIndex={-1}>
      <div className="chatgpt-example-header">
        <FileText aria-hidden="true" size={23} />
        <div>
          <p>Demostración interactiva</p>
          <h2 id="ejemplo-titulo">Documentar una función</h2>
        </div>
      </div>
      <div className="chatgpt-example-body">
        <label htmlFor="chatgpt-example-code">Código de ejemplo</label>
        <textarea
          id="chatgpt-example-code"
          rows={3}
          maxLength={280}
          spellCheck={false}
          value={code}
          onChange={(event) => {
            setCode(event.target.value);
            setPreparedCode('');
          }}
        />
        <button
          type="button"
          className="chatgpt-button chatgpt-primary"
          onClick={() => setPreparedCode(code)}
          disabled={prepared || !code.trim()}
        >
          <Braces size={17} aria-hidden="true" />
          {prepared ? 'Ejemplo preparado' : 'Preparar ejemplo'}
        </button>
        <div className="chatgpt-example-result">
          <p aria-live="polite">{prepared ? 'Prompt preparado' : 'Plantilla del prompt'}</p>
          <pre>{preview}</pre>
        </div>
      </div>
    </section>
  );
}

export default function ChatGptLanding() {
  const listingUrl = getChatGptListingUrl(import.meta.env.VITE_BIBLIOTECA_CHATGPT_LISTING_URL);
  const [copyStatus, setCopyStatus] = useState('');

  useEffect(() => {
    const title = document.title;
    document.title = 'Biblioteca para ChatGPT';
    return () => { document.title = title; };
  }, []);

  return (
    <div className="chatgpt-page">
      <header className="chatgpt-site-header">
        <div className="chatgpt-boundary chatgpt-header-inner">
          <a className="chatgpt-wordmark" href="/">
            <span className="chatgpt-brand-mark"><BookOpen size={21} aria-hidden="true" /></span>
            Biblioteca
          </a>
          <nav aria-label="Navegación de Biblioteca para ChatGPT">
            <a href="#guia">Cómo usarla</a>
            <a href="#piloto-qa">Piloto privado</a>
            <a href="/">Explorar la web</a>
          </nav>
        </div>
      </header>

      <main className="chatgpt-boundary">
        <div className="chatgpt-hero">
          <div className="chatgpt-intro">
            <h1>Biblioteca para ChatGPT</h1>
            <p>Encuentra prompts y skills con ejemplos, prepara el recurso que necesitas y úsalo en tu conversación.</p>
            <div className="chatgpt-hero-actions">
              {listingUrl ? (
                <a className="chatgpt-button chatgpt-primary" href={listingUrl} rel="noreferrer">
                  Activar Biblioteca en ChatGPT <ArrowUpRight size={17} aria-hidden="true" />
                </a>
              ) : (
                <a className="chatgpt-button chatgpt-primary" href="#piloto-qa">Conectar Biblioteca en ChatGPT</a>
              )}
              <a className="chatgpt-button chatgpt-secondary" href="/">Ir al catálogo web</a>
            </div>
          </div>
          <PromptExample />
        </div>

        <section className="chatgpt-guide" id="guia" aria-labelledby="guia-titulo">
          <div className="chatgpt-guide-intro">
            <h2 id="guia-titulo">Cómo usarla en ChatGPT</h2>
            <p>{listingUrl ? 'Instala Biblioteca desde su ficha en el directorio de ChatGPT para empezar.' : 'Si ya tienes Biblioteca instalada, puedes abrirla desde una conversación.'}</p>
          </div>
          <ol>
            <li><strong>Abre Biblioteca en el chat.</strong> Selecciona Biblioteca desde <b>+</b> o desde el menú de complementos. Luego escribe «Abre Biblioteca».</li>
            <li><strong>Revisa el ejemplo.</strong> Abre la ficha para ver qué necesita el recurso, qué resultado propone y quién lo creó.</li>
            <li><strong>Prepara y usa.</strong> Rellena los campos de un prompt si los tiene y elige cuándo usarlo en la conversación.</li>
          </ol>
        </section>

        <section className="chatgpt-guide chatgpt-pilot" id="piloto-qa" aria-labelledby="piloto-qa-titulo" tabIndex={-1}>
          <div className="chatgpt-guide-intro">
            <h2 id="piloto-qa-titulo">Guía del piloto privado</h2>
            <p>Para quienes recibieron una invitación. QA mantiene el acceso protegido; la prueba en ChatGPT se realiza en una ventana acordada con quien coordina.</p>
            <div className="chatgpt-hero-actions">
              <button type="button" className="chatgpt-button chatgpt-secondary" onClick={async () => {
                setCopyStatus(await copyText(PILOT_MCP_URL) ? 'URL copiada.' : 'Selecciona y copia la URL del servidor.');
              }}>Copiar URL</button>
              <a className="chatgpt-button chatgpt-primary" href="https://chatgpt.com/plugins" target="_blank" rel="noopener noreferrer">Agregar Biblioteca en ChatGPT <ArrowUpRight size={17} aria-hidden="true" /></a>
            </div>
            <input aria-label="URL del servidor del piloto QA" readOnly value={PILOT_MCP_URL} onFocus={event => event.currentTarget.select()} />
            <p role="status">{copyStatus}</p>
            <a className="chatgpt-button chatgpt-secondary" href="https://qa.biblioteca.browns.studio/?section=mi-biblioteca">Abrir Mi Biblioteca en QA</a>
          </div>
          <div>
            <ol>
              <li><strong>Acepta la invitación de Vercel.</strong> Abre la invitación que recibiste por correo y acepta el acceso antes de entrar en QA. Si todavía te pide permiso, avisa a quien coordina.</li>
              <li><strong>Entra con Google en QA.</strong> Abre Mi Biblioteca con el botón de esta guía y pulsa «Entrar con Google». Avisa a quien coordina después de tu primer inicio de sesión y espera su confirmación de acceso.</li>
              <li><strong>Guarda un prompt de prueba.</strong> Crea «Prueba · Web a ChatGPT» con el texto «Resume una nota ficticia en tres viñetas». Recarga Mi Biblioteca y comprueba que sigue ahí.</li>
              <li><strong>Agrega Biblioteca en ChatGPT.</strong> Pulsa «Copiar URL» y «Agregar Biblioteca en ChatGPT». Se abrirá Complementos en otra pestaña. Elige «Añadir → Añadir servidor MCP personalizado», ponle «Biblioteca QA», pega la URL y selecciona OAuth. Crea el complemento, pulsa «Conectar» con el mismo Google que usaste en QA y confirma «Conectar con ChatGPT».</li>
              <li><strong>Comprueba la ida y vuelta.</strong> Abre un chat nuevo, selecciona el complemento y pide «Abre Mi Biblioteca». Recupera el prompt de prueba y guarda otro desde el panel. Vuelve a la web de QA, recarga Mi Biblioteca y comprueba que aparecen ambos. Cuenta a quien coordina si algún paso se detiene.</li>
            </ol>
            <p>Si recibes un regalo de acceso Pro, canjéalo en Planes de QA con el código compartido en privado. Este paso es opcional.</p>
          </div>
        </section>

        <section className="chatgpt-create" aria-labelledby="biblioteca-titulo">
          <div>
            <h2 id="biblioteca-titulo">Tus recursos en Mi Biblioteca</h2>
            <p>Entra con Google en la web para guardar tus prompts y skills y volver a encontrarlos.</p>
          </div>
          <a className="chatgpt-button chatgpt-secondary" href="/?section=mi-biblioteca">Abrir Mi Biblioteca</a>
        </section>
      </main>

      <footer className="chatgpt-boundary chatgpt-footer">
        <a href="/">Biblioteca · Prompts y skills</a>
      </footer>
    </div>
  );
}
