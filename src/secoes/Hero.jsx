import { CONFIG, linkCheckout } from "../config.js";

const Check = () => (
  <span className="check" aria-hidden="true">
    <svg viewBox="0 0 24 24" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3.4">
      <path d="M4 12.5l5 5 11-11" />
    </svg>
  </span>
);

const AVATARES = [
  "./img/avatar-1.webp",
  "./img/avatar-2.webp",
  "./img/avatar-3.webp",
  "./img/avatar-4.webp",
];

export default function Hero() {
  return (
    <header className="hero" id="hero">
      <div className="wrap hero-grid">
        <span className="badge-pill">
          <span className="dot" aria-hidden="true" /> Mapa da Aprovação · Profissional de Apoio Escolar · Sorriso-MT 2027
        </span>

        <h1>
          Domine o Edital de Sorriso e{" "}
          <span className="hero-teal">garanta a aprovação</span> que paga{" "}
          <span className="hero-hl">até R$ 4.212 por mês.</span>
        </h1>

        <div
          className="hero-art"
          role="img"
          aria-label="Coleção digital Sorriso-MT: capa, mapas visuais e consulta no celular"
        >
          <div className="product-art product-art--hero">
            <img
              className="product-sheet sheet-left"
              src="./img/mapa-047.webp"
              alt=""
              width="952"
              height="1348"
              loading="eager"
            />
            <img
              className="product-sheet sheet-right"
              src="./img/mapa-114.webp"
              alt=""
              width="952"
              height="1348"
              loading="eager"
            />
            <div className="product-book">
              <img
                src="./img/capa.webp"
                alt="Capa do material Mapa da Aprovação Sorriso-MT 2027, Profissional de Apoio Escolar"
                width="893"
                height="1263"
                loading="eager"
                fetchPriority="high"
              />
            </div>
            <div className="product-phone">
              <div className="phone-speaker" />
              <img
                src="./img/capa.webp"
                alt=""
                width="893"
                height="1263"
                loading="eager"
              />
            </div>
          </div>
        </div>

        <div className="hero-copy">
          <p className="lead">
            120 mapas mentais para estudar de forma inteligente, em poucas horas por dia, e garantir sua aprovação no
            dia {CONFIG.dataProva.slice(0, 5)}.
          </p>

          <ul className="hero-bullets">
            <li>
              <Check /> Aprenda mais em menos tempo de cadeira, mesmo trabalhando o dia inteiro
            </li>
            <li>
              <Check /> Cada tema do edital em uma página que o cérebro guarda de verdade
            </li>
            <li>
              <Check /> Pegadinhas destacadas antes da prova, não na correção
            </li>
          </ul>

          <a href={linkCheckout()} className="btn btn--lg hero-cta">
            QUERO O MAPA DA APROVAÇÃO <span className="arr" aria-hidden="true">→</span>
          </a>

          <div className="uso-linha">
            <div className="uso-avs" aria-hidden="true">
              {AVATARES.map((src) => (
                <img key={src} src={src} alt="" width="44" height="44" loading="lazy" decoding="async" />
              ))}
            </div>
            <p>
              Cobre o edital inteiro, <strong>da Constituição à Lei Municipal nº 3.961/2026</strong>.
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
