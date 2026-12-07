
import { useState, useEffect } from "react";

import {
  ArrowUpRight, ArrowRight, Menu, X, Globe2, Bot, Instagram, PanelsTopLeft,
  Check, Sparkles, Target, Users, Award, ChevronDown, MessageCircle, Mail,
  Zap, Layers3
} from "lucide-react";

const phone = "351934269644";
const whatsapp = (message: string) => `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

const emails = ["juanmatheussilvac@gmail.com", "leticiaferro98@gmail.com"];

const services = [
  {
    id: "websites", number: "01", icon: Globe2, title: "Criação de websites",
    headline: "Websites que representam a qualidade do teu negócio.",
    desc: "Criamos websites profissionais, modernos e adaptados a todos os dispositivos, ajudando empresas a construir uma presença digital forte e conquistar novos clientes.",
    items: ["Websites empresariais", "Websites para restaurantes e comércio local", "Páginas de destino", "Páginas de apresentação", "Catálogos digitais", "Websites personalizados"],
    message: "Olá! Tenho interesse no serviço de criação de websites da NORYQ. Gostaria de receber mais informações e um orçamento."
  },
  {
    id: "ia", number: "02", icon: Bot, title: "Inteligência artificial",
    headline: "Torna a tua empresa mais inteligente.",
    desc: "Implementamos soluções de inteligência artificial para ajudar empresas a automatizar tarefas, melhorar o atendimento e otimizar processos.",
    items: ["Assistentes virtuais", "Chatbots inteligentes", "Atendimento automatizado", "Integrações com IA", "Automatização de processos", "Soluções inteligentes personalizadas"],
    message: "Olá! Tenho interesse nas soluções de inteligência artificial da NORYQ. Gostaria de receber mais informações e um orçamento."
  },
  {
    id: "instagram", number: "03", icon: Instagram, title: "Gestão de Instagram",
    headline: "A tua empresa merece uma presença digital profissional.",
    desc: "Desenvolvemos e gerimos a presença da tua empresa no Instagram, através de conteúdos estratégicos e uma identidade visual consistente.",
    items: ["Gestão de publicações", "Criação de histórias", "Design de conteúdos", "Planeamento editorial", "Organização do perfil", "Conteúdos promocionais"],
    message: "Olá! Tenho interesse no serviço de gestão de Instagram da NORYQ. Gostaria de receber mais informações e um orçamento."
  },
  {
    id: "sistemas", number: "04", icon: PanelsTopLeft, title: "Sistemas personalizados",
    headline: "Sistemas desenvolvidos à medida do teu negócio.",
    desc: "Criamos ferramentas digitais personalizadas para ajudar empresas a organizar operações, gerir clientes e simplificar processos.",
    items: ["Sistemas de reservas", "Gestão de clientes", "Painéis administrativos", "Sistemas de gestão", "Plataformas personalizadas", "Gestão de pedidos"],
    message: "Olá! Tenho interesse em sistemas personalizados da NORYQ. Gostaria de receber mais informações e um orçamento."
  }
];

const faqs = [
  ["Quanto custa criar um website?", "O valor depende dos objetivos, das funcionalidades, da dimensão e dos conteúdos necessários. Depois de percebermos o que procuras, apresentamos uma proposta adequada ao teu projeto."],
  ["Quanto tempo demora um projeto?", "O prazo varia consoante a complexidade e os materiais envolvidos. Definimos uma previsão na fase de planeamento e mantemos comunicação ao longo do desenvolvimento."],
  ["Trabalham com pequenas empresas?", "Sim. Trabalhamos com empresas de diferentes dimensões, incluindo pequenos negócios e comércio local. A solução é ajustada às necessidades de cada cliente."],
  ["Como funciona a implementação de IA?", "Começamos por identificar tarefas ou processos que podem beneficiar de inteligência artificial. Depois avaliamos a solução, definimos o âmbito e planeamos a implementação."],
  ["Posso contratar apenas um serviço?", "Sim. Podes contratar qualquer um dos serviços de forma independente, sem necessidade de adquirir um conjunto de soluções."],
  ["Como posso solicitar um orçamento?", "Podes preencher o formulário nesta página ou contactar-nos diretamente por WhatsApp ou email. Partilha o que precisas e entraremos em contacto para perceber o projeto."]
] as const;

function Brand({ light = false }: { light?: boolean }) {
  return <a className={`brand ${light ? "brand-light" : ""}`} href="#inicio" aria-label="NORYQ — Início">
    <img src="/noryq-symbol.png" alt="" /><span>NORYQ</span>
  </a>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [faqOpen, setFaqOpen] = useState<number | null>(0);
  const [showIntro, setShowIntro] = useState(true);

  const [form, setForm] = useState({ nome: "", empresa: "", email: "", telefone: "", servico: "Criação de Websites", descricao: "" });
  const [formError, setFormError] = useState("");

  useEffect(() => {
    const timer = window.setTimeout(() => setShowIntro(false), 2400);
    return () => window.clearTimeout(timer);
  }, []);

  const submitForm = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!form.nome.trim() || !form.email.trim() || !form.servico || !form.descricao.trim()) {
      setFormError("Preenche os campos obrigatórios antes de continuar.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setFormError("Introduz um endereço de email válido.");
      return;
    }

    setFormError("");
    const message = `Olá! Gostaria de solicitar um orçamento à NORYQ.\n\nNome: ${form.nome}\nEmpresa: ${form.empresa || "Não indicado"}\nEmail: ${form.email}\nTelefone: ${form.telefone || "Não indicado"}\nServiço: ${form.servico}\nDescrição: ${form.descricao}`;

    window.open(whatsapp(message), "_blank", "noopener,noreferrer");
  };

  const closeMenu = () => setMenuOpen(false);
  const nav = [["Início", "#inicio"], ["Serviços", "#servicos"], ["Sobre nós", "#sobre"], ["Projetos", "#projetos"], ["Contactos", "#contactos"]];

  return <>
    <style>{`
      .noryq-intro {
        position: fixed;
        inset: 0;
        z-index: 99999;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 18px;
        background: #050505;
        animation: noryqIntroExit 0.8s ease 1.6s forwards;
        pointer-events: all;
      }
      .noryq-intro-glow {
        position: absolute;
        width: 220px;
        height: 220px;
        border-radius: 50%;
        background: rgba(255,255,255,0.12);
        filter: blur(65px);
        animation: noryqGlow 1.8s ease-in-out infinite alternate;
      }
      .noryq-intro-logo {
        position: relative;
        z-index: 1;
        width: 105px;
        height: 105px;
        object-fit: contain;
        opacity: 0;
        transform: scale(0.65);
        animation: noryqLogoEnter 1s cubic-bezier(.2,.8,.2,1) 0.15s forwards;
      }
      .noryq-intro-name {
        position: relative;
        z-index: 1;
        color: #fff;
        font-family: inherit;
        font-size: 19px;
        font-weight: 700;
        letter-spacing: 9px;
        padding-left: 9px;
        opacity: 0;
        animation: noryqNameEnter 0.8s ease 0.65s forwards;
      }
      @keyframes noryqLogoEnter {
        to { opacity: 1; transform: scale(1); }
      }
      @keyframes noryqNameEnter {
        to { opacity: 1; }
      }
      @keyframes noryqGlow {
        from { opacity: 0.45; transform: scale(0.8); }
        to { opacity: 1; transform: scale(1.2); }
      }
      @keyframes noryqIntroExit {
        to { opacity: 0; visibility: hidden; pointer-events: none; }
      }
      @media (prefers-reduced-motion: reduce) {
        .noryq-intro, .noryq-intro-logo, .noryq-intro-name, .noryq-intro-glow {
          animation-duration: 0.01ms;
          animation-delay: 0ms;
        }
      }
    `}</style>

    {showIntro && <div className="noryq-intro" aria-label="NORYQ">
      <div className="noryq-intro-glow"></div>
      <img className="noryq-intro-logo" src="/noryq-symbol.png" alt="NORYQ" />
      <span className="noryq-intro-name">NORYQ</span>
    </div>}

    <header className="header">
      <div className="container nav-wrap">
        <Brand />
        <nav className={menuOpen ? "nav nav-open" : "nav"} aria-label="Navegação principal">
          {nav.map(([label, href]) => <a key={href} href={href} onClick={closeMenu}>{label}</a>)}
          <a className="nav-cta mobile-cta" href="#orcamento" onClick={closeMenu}>Solicitar orçamento <ArrowUpRight size={16}/></a>
        </nav>
        <a className="nav-cta desktop-cta" href="#orcamento">Solicitar orçamento <ArrowUpRight size={16}/></a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}>{menuOpen ? <X/> : <Menu/>}</button>
      </div>
    </header>

    <main>
      <section className="hero" id="inicio">
        <div className="hero-grid"></div>
        <div className="container hero-inner">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-line"></span>NORYQ — TECNOLOGIA E INOVAÇÃO</div>
            <h1>A tecnologia que leva o teu negócio <span>mais longe.</span></h1>
            <p className="hero-desc">Desenvolvemos soluções digitais inteligentes para empresas que querem evoluir. Criamos websites, implementamos inteligência artificial, gerimos redes sociais e desenvolvemos sistemas personalizados.</p>
            <div className="hero-actions">
              <a className="button button-light" href="#servicos">Conhecer os nossos serviços <ArrowUpRight size={17}/></a>
              <a className="button button-outline" href="#contactos">Falar connosco <ArrowRight size={17}/></a>
            </div>
            <div className="hero-note"><span className="status-dot"></span>Soluções digitais pensadas para o teu negócio</div>
          </div>
          <div className="hero-art" aria-label="Composição gráfica abstrata da NORYQ">
            <div className="art-orbit orbit-one"></div><div className="art-orbit orbit-two"></div>
            <div className="art-core"><img src="/noryq-symbol.png" alt="Símbolo NORYQ"/></div>
            <div className="art-chip chip-top"><Sparkles size={15}/> Tecnologia com propósito</div>
            <div className="art-chip chip-bottom"><span className="chip-square"></span> Ideias em movimento</div>
            <div className="art-cross cross-one">+</div><div className="art-cross cross-two">+</div>
          </div>
        </div>
        <div className="hero-bottom container"><span>01 / 04</span><span className="hero-bottom-line"></span><span>IDEIAS QUE EVOLUEM</span></div>
      </section>

      <section className="intro-strip">
        <div className="container intro-inner"><p>O digital não é apenas o futuro.<br/><strong>É o próximo passo do teu negócio.</strong></p><a href="#sobre" className="text-link">Conhece a NORYQ <ArrowUpRight size={16}/></a></div>
      </section>

      <section className="section services-section" id="servicos">
        <div className="container">
          <div className="section-head">
            <div><div className="eyebrow dark-eyebrow">O QUE FAZEMOS</div><h2>Soluções para <span>evoluir.</span></h2></div>
            <p>Da primeira presença digital à automatização de processos, ajudamos a transformar necessidades em soluções concretas.</p>
          </div>
          <div className="service-grid">
            {services.map((s) => {
              const Icon = s.icon;
              return <article className="service-card" key={s.id}>
                <div className="service-top"><span>{s.number} / 04</span><div className="service-icon"><Icon size={22}/></div></div>
                <h3>{s.title}</h3><h4>{s.headline}</h4><p>{s.desc}</p>
                <ul>{s.items.map(item => <li key={item}><Check size={14}/>{item}</li>)}</ul>
                <div className="service-links">
                  <a className="service-link" href={whatsapp(s.message)} target="_blank" rel="noreferrer">Quero saber mais <ArrowUpRight size={16}/></a>
                  <div className="service-mail">{emails.map((email, i) => <a key={email} href={`mailto:${email}?subject=${encodeURIComponent("Pedido de informações — " + s.title)}`} aria-label={`Enviar email para ${email}`}>{i === 0 ? "Email 1" : "Email 2"}</a>)}</div>
                </div>
              </article>;
            })}
          </div>
        </div>
      </section>

      <section className="why-section" id="sobre">
        <div className="container why-layout">
          <div className="why-left"><div className="eyebrow">PORQUÊ A NORYQ</div><h2>Mais do que tecnologia.<br/><span>Uma nova forma</span><br/>de avançar.</h2><p>Acreditamos que a tecnologia deve simplificar o dia a dia, abrir possibilidades e ajudar cada negócio a chegar mais longe.</p><a className="button button-light" href="#contactos">Vamos conversar <ArrowUpRight size={17}/></a></div>
          <div className="values-grid">
            {[
              [Target, "Personalização", "Cada projeto é desenvolvido de acordo com as necessidades do cliente."],
              [Zap, "Inovação", "Utilizamos ferramentas modernas para criar soluções digitais."],
              [Users, "Proximidade", "Comunicação direta e acompanhamento durante o projeto."],
              [Award, "Qualidade", "Atenção aos detalhes, funcionalidade e apresentação profissional."]
            ].map(([Icon, title, desc], i) => {
              const I = Icon as typeof Target;
              return <div className="value" key={String(title)}><span className="value-num">0{i+1}</span><I size={23}/><h3>{String(title)}</h3><p>{String(desc)}</p></div>;
            })}
          </div>
        </div>
      </section>

      <section className="section process-section">
        <div className="container">
          <div className="section-head"><div><div className="eyebrow dark-eyebrow">DO CONCEITO À REALIDADE</div><h2>Um processo <span>simples.</span></h2></div><p>Trabalhamos com etapas claras para que saibas sempre o que esperar e onde estamos no desenvolvimento.</p></div>
          <div className="process-grid">
            {[
              ["01", "Conversa inicial", "Conhecemos a empresa e percebemos as necessidades."],
              ["02", "Planeamento", "Definimos a melhor solução para o projeto."],
              ["03", "Desenvolvimento", "Construímos e aperfeiçoamos a solução."],
              ["04", "Entrega", "Apresentamos o resultado final e asseguramos o acompanhamento acordado."]
            ].map(([n, title, desc]) => <div className="process-step" key={n}><span>{n}</span><div className="process-rule"></div><h3>{title}</h3><p>{desc}</p></div>)}
          </div>
        </div>
      </section>

      <section className="portfolio-section" id="projetos">
        <div className="container">
          <div className="section-head portfolio-head"><div><div className="eyebrow">TRABALHO COM IDENTIDADE</div><h2>Projetos que ganham <span>forma.</span></h2></div><p>Uma seleção de trabalho desenvolvido pela NORYQ. Novos projetos serão adicionados aqui à medida que crescemos.</p></div>
          <div className="portfolio-card">
            <div className="portfolio-visual">
              <div className="mock-browser"><div className="browser-bar"><i></i><i></i><i></i><span>padariadragao.lovable.app</span></div><div className="bakery-preview"><div className="bakery-brand">PADARIA<br/><b>DRAGÃO</b></div><div className="bakery-copy">O sabor de todos os dias.<small>Pão · Bolos · Salgados · Pastelaria</small></div><div className="bread-shape"></div></div></div>
              <div className="portfolio-stamp"><Layers3 size={16}/> PROJETO 001</div>
            </div>
            <div className="portfolio-info"><div className="project-type">WEBSITE <span>•</span> COMÉRCIO LOCAL</div><h3>Padaria Dragão</h3><p>Desenvolvimento de uma presença digital para apresentar os produtos e informações da padaria.</p><a href="https://padariadragao.lovable.app" target="_blank" rel="noreferrer" className="button button-dark">Visitar projeto <ArrowUpRight size={17}/></a></div>
          </div>
          <div className="future-projects"><span>EM DESENVOLVIMENTO</span><p>O próximo projeto pode ser o teu.</p><a href="#orcamento">Fala connosco <ArrowUpRight size={15}/></a></div>
        </div>
      </section>

      <section className="contact-section" id="contactos">
        <div className="container contact-layout">
          <div className="contact-copy"><div className="eyebrow">VAMOS COMEÇAR?</div><h2>O próximo passo<br/>começa com uma <span>conversa.</span></h2><p>Conta-nos o que tens em mente. Estamos disponíveis para conhecer o teu projeto e encontrar a solução certa.</p>
            <a className="whatsapp-big" href={whatsapp("Olá! Gostaria de falar com a NORYQ sobre um projeto.")} target="_blank" rel="noreferrer"><MessageCircle size={21}/><span><b>Falar pelo WhatsApp</b><small>+351 934 269 644</small></span><ArrowUpRight size={19}/></a>
            <div className="contact-emails">{emails.map(email => <a key={email} href={`mailto:${email}?subject=${encodeURIComponent("Pedido de informações — NORYQ")}`}><Mail size={15}/>{email}</a>)}</div>
          </div>
          <div className="quote-form" id="orcamento"><div className="form-heading"><span>01 — 06</span><h3>Solicita o teu orçamento.</h3><p>Preenche os dados e continua através do WhatsApp.</p></div>
            <form onSubmit={submitForm}>
              <div className="form-row"><label>Nome completo *<input required value={form.nome} onChange={e => setForm({...form, nome:e.target.value})} placeholder="O teu nome"/></label><label>Nome da empresa<input value={form.empresa} onChange={e => setForm({...form, empresa:e.target.value})} placeholder="Nome da empresa"/></label></div>
              <div className="form-row"><label>Email *<input required type="email" value={form.email} onChange={e => setForm({...form, email:e.target.value})} placeholder="nome@empresa.pt"/></label><label>Telefone<input type="tel" value={form.telefone} onChange={e => setForm({...form, telefone:e.target.value})} placeholder="+351"/></label></div>
              <label>Serviço pretendido *<select value={form.servico} onChange={e => setForm({...form, servico:e.target.value})}><option>Criação de Websites</option><option>Inteligência Artificial</option><option>Gestão de Instagram</option><option>Sistemas Personalizados</option></select></label>
              <label>Descrição do projeto *<textarea required rows={4} value={form.descricao} onChange={e => setForm({...form, descricao:e.target.value})} placeholder="Conta-nos um pouco sobre o que precisas..."/></label>
              {formError && <p className="form-error" role="alert">{formError}</p>}
              <button className="button button-light submit-button" type="submit">Enviar pedido pelo WhatsApp <ArrowUpRight size={17}/></button>
              <p className="form-privacy">Ao continuar, será aberta uma conversa no WhatsApp com os dados preenchidos. O envio só fica concluído quando confirmares a mensagem na aplicação.</p>
              <div className="form-email-links"><span>Preferes email?</span>{emails.map((email, i) => <a key={email} href={`mailto:${email}?subject=${encodeURIComponent("Pedido de orçamento — NORYQ")}`}>Email {i+1}</a>)}</div>
            </form>
          </div>
        </div>
      </section>

      <section className="faq-section">
        <div className="container faq-layout"><div><div className="eyebrow dark-eyebrow">DÚVIDAS FREQUENTES</div><h2>O que gostavas<br/>de <span>saber?</span></h2><p>Se a tua questão não estiver aqui, fala connosco diretamente.</p><a className="text-link" href={whatsapp("Olá! Tenho uma questão sobre os serviços da NORYQ.")} target="_blank" rel="noreferrer">Fazer uma pergunta <ArrowUpRight size={16}/></a></div>
          <div className="faq-list">{faqs.map(([q, a], i) => <div className={`faq-item ${faqOpen === i ? "faq-active" : ""}`} key={q}><button onClick={() => setFaqOpen(faqOpen === i ? null : i)} aria-expanded={faqOpen === i}><span>{q}</span><ChevronDown size={19}/></button>{faqOpen === i && <p>{a}</p>}</div>)}</div>
        </div>
      </section>
    </main>

    <footer className="footer">
      <div className="container">
        <div className="footer-main"><div className="footer-about"><Brand light/><p>Soluções digitais pensadas para empresas que querem evoluir, simplificar e chegar mais longe.</p><a className="footer-instagram" href="https://www.instagram.com/noryq_/" target="_blank" rel="noreferrer"><Instagram size={17}/> Instagram <ArrowUpRight size={14}/></a></div>
          <div className="footer-col"><h4>Explorar</h4>{nav.map(([label, href]) => <a key={href} href={href}>{label}</a>)}</div>
          <div className="footer-col"><h4>Serviços</h4>{services.map(s => <a key={s.id} href="#servicos">{s.title}</a>)}</div>
          <div className="footer-col"><h4>Contactos</h4><a href={whatsapp("Olá! Gostaria de falar com a NORYQ.")} target="_blank" rel="noreferrer">WhatsApp: +351 934 269 644</a>{emails.map(email => <a key={email} href={`mailto:${email}`}>{email}</a>)}</div>
        </div>
        <div className="footer-bottom"><span>© 2026 NORYQ. Todos os direitos reservados.</span><span>NORYQ — Soluções digitais para empresas que querem evoluir.</span><a href="#inicio">Voltar ao início ↑</a></div>
      </div>
    </footer>

    <a className="floating-wa" href={whatsapp("Olá! Gostaria de falar com a NORYQ.")} target="_blank" rel="noreferrer" aria-label="Contactar a NORYQ pelo WhatsApp"><MessageCircle size={21}/></a>
  </>;
}

export default App;


