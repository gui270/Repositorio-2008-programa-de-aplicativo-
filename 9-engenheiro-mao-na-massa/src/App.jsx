import './App.css'

const benefits = [
  {
    number: '01',
    title: 'Segurança em primeiro lugar',
    description:
      'Cálculos, normas e inspeções garantem estruturas confiáveis para quem constrói e para quem vive nelas.',
    icon: '⌂',
  },
  {
    number: '02',
    title: 'Cidades que funcionam',
    description:
      'Edifícios, estradas, pontes e redes de saneamento conectam pessoas e tornam a vida cotidiana possível.',
    icon: '↗',
  },
  {
    number: '03',
    title: 'Construir pensando no amanhã',
    description:
      'Materiais eficientes e planejamento responsável ajudam a reduzir impactos e aproveitar melhor os recursos.',
    icon: '◎',
  },
]

const references = [
  {
    name: 'Confea',
    detail: 'Ética e exercício profissional',
    url: 'https://www.confea.org.br/',
  },
  {
    name: 'CBIC',
    detail: 'Construção e desenvolvimento',
    url: 'https://cbic.org.br/',
  },
  {
    name: 'ArchDaily Brasil',
    detail: 'Arquitetura e projetos',
    url: 'https://www.archdaily.com.br/br',
  },
]

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
      <path d="M4.25 10h11.5m-4.5-4.5 4.5 4.5-4.5 4.5" />
    </svg>
  )
}

function BuildingIllustration() {
  return (
    <div className="building-scene" aria-label="Ilustração 3D de edifícios em construção" role="img">
      <div className="scene-orbit orbit-one" />
      <div className="scene-orbit orbit-two" />
      <div className="scene-label label-top">
        <span className="label-dot" />
        ESTUDO · ESTRUTURAS
      </div>
      <div className="scene-label label-side">
        <span className="label-dot" />
        ESTRUTURA
      </div>
      <div className="ground-grid" />
      <div className="building building-back">
        <div className="building-roof" />
        <div className="building-face building-face-front">
          <div className="window-grid">
            {Array.from({ length: 12 }, (_, index) => <i key={index} />)}
          </div>
        </div>
        <div className="building-face building-face-side" />
      </div>
      <div className="building building-front">
        <div className="building-roof" />
        <div className="building-face building-face-front">
          <div className="window-grid">
            {Array.from({ length: 15 }, (_, index) => <i key={index} />)}
          </div>
        </div>
        <div className="building-face building-face-side" />
      </div>
      <div className="crane">
        <span className="crane-mast" />
        <span className="crane-arm" />
        <span className="crane-cable" />
        <span className="crane-hook" />
        <span className="crane-counterweight" />
      </div>
      <div className="scene-coordinate">23°33&apos;01.7&quot;S&nbsp; 46°38&apos;02.4&quot;W</div>
    </div>
  )
}

function App() {
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#inicio" aria-label="Engenharia em Foco, início">
          <span className="brand-mark" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span>ENGENHARIA<span className="brand-light">EM FOCO</span></span>
        </a>
        <nav className="main-nav" aria-label="Navegação principal">
          <a href="#importancia">Importância</a>
          <a href="#projetar">O que fazemos</a>
          <a href="#referencias">Referências</a>
        </nav>
        <a className="header-link" href="#referencias">
          Explore o tema <ArrowIcon />
        </a>
      </header>

      <section className="hero section-wrap" id="inicio">
        <div className="hero-copy">
          <div className="eyebrow"><span /> IDEIAS QUE VIRAM ESPAÇOS</div>
          <h1>Construir é<br />dar forma ao <span>futuro.</span></h1>
          <p>
            A engenharia civil transforma conhecimento em lugares mais seguros,
            conectados e feitos para as pessoas.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#importancia">
              Descubra por quê <ArrowIcon />
            </a>
            <a className="text-link" href="#projetar">Conheça a profissão <span>↓</span></a>
          </div>
          <div className="hero-note">
            <span className="note-line" />
            <span>DO PRIMEIRO TRAÇO<br /><strong>À CIDADE QUE VEM AÍ</strong></span>
          </div>
        </div>
        <div className="hero-art">
          <div className="art-index">01 <span>/ 03</span></div>
          <BuildingIllustration />
          <div className="art-caption"><span>FIG. 01</span> — CIDADE EM CONSTRUÇÃO</div>
        </div>
        <div className="hero-bottom">
          <span>ENGENHARIA PARA A VIDA REAL</span>
          <a href="#importancia" aria-label="Role para conhecer a importância">↓</a>
          <span>PROJETAR · PLANEJAR · TRANSFORMAR</span>
        </div>
      </section>

      <section className="importance section-wrap" id="importancia">
        <div className="section-heading">
          <div>
            <div className="eyebrow"><span /> MAIS DO QUE CONCRETO E AÇO</div>
            <h2>Por que a engenharia<br />civil importa<span>?</span></h2>
          </div>
          <p>
            Está presente em quase tudo ao nosso redor. É o trabalho que faz
            ideias saírem do papel — com responsabilidade, técnica e propósito.
          </p>
        </div>
        <div className="benefit-grid">
          {benefits.map((benefit) => (
            <article className="benefit-card" key={benefit.number}>
              <div className="card-topline"><span>{benefit.number}</span><span className="benefit-icon">{benefit.icon}</span></div>
              <h3>{benefit.title}</h3>
              <p>{benefit.description}</p>
              <span className="card-rule" />
            </article>
          ))}
        </div>
      </section>

      <section className="practice" id="projetar">
        <div className="practice-inner section-wrap">
          <div className="practice-stamp">C<br />E</div>
          <div>
            <div className="eyebrow eyebrow-light"><span /> DA IDEIA À REALIDADE</div>
            <h2>O que faz um<br />engenheiro civil?</h2>
          </div>
          <div className="practice-copy">
            <p>
              Planeja, projeta e acompanha obras de infraestrutura e edificações.
              Também coordena equipes, avalia materiais e verifica se cada etapa
              segue as normas técnicas e de segurança.
            </p>
            <div className="practice-tags">
              <span>ESTRUTURAS</span><span>INFRAESTRUTURA</span><span>GESTÃO DE OBRAS</span>
            </div>
          </div>
          <div className="practice-index">02 <span>— CAMPO DE ATUAÇÃO</span></div>
        </div>
      </section>

      <section className="references section-wrap" id="referencias">
        <div className="references-heading">
          <div>
            <div className="eyebrow"><span /> PARA CONTINUAR EXPLORANDO</div>
            <h2>Boas fontes.<br /><span>Grandes ideias.</span></h2>
          </div>
          <p>Conheça instituições e publicações para descobrir mais sobre construção, projetos e a profissão.</p>
        </div>
        <div className="reference-list">
          {references.map((reference, index) => (
            <a className="reference-item" href={reference.url} target="_blank" rel="noreferrer" key={reference.name}>
              <span className="reference-number">0{index + 1}</span>
              <span className="reference-name">{reference.name}<small>{reference.detail}</small></span>
              <span className="reference-arrow"><ArrowIcon /></span>
            </a>
          ))}
        </div>
      </section>

      <footer className="site-footer">
        <a className="brand footer-brand" href="#inicio">
          <span className="brand-mark" aria-hidden="true"><i /><i /><i /></span>
          <span>ENGENHARIA<span className="brand-light">EM FOCO</span></span>
        </a>
        <span>IDEIAS BEM CONSTRUÍDAS MUDAM O MUNDO.</span>
        <a href="#inicio">VOLTAR AO TOPO ↑</a>
      </footer>
    </main>
  )
}

export default App
