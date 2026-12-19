import { PARTES } from "../dados.js";

export default function Pesos() {
  return (
    <section className="sec pesos">
      <div className="wrap">
        <div className="centro">
          <h2>
            São só 10 questões. <span className="hl">Cada uma vale 0,8 ponto</span> e pode decidir a sua vaga.
          </h2>
          <p className="lead">
            A prova objetiva tem 10 questões de múltipla escolha (A a D), das 8h às 10h, e vale de 0 a 8,0 pontos. Quem fizer
            menos de 4,0 é eliminado, e os títulos (até 2,0) só servem para classificar. Por isso o material cobre as 7 normas
            do edital em 8 blocos, para nenhuma questão pegar você de surpresa.
          </p>
        </div>
        <div className="partes">
          {PARTES.map((p) => (
            <article key={p.n} className={`parte c-${p.cor}`}>
              <header>
                <div>
                  <small>{p.n}</small>
                  <h3>{p.titulo}</h3>
                </div>
                <span className="parte-n"><b>{p.mapas}</b>mapas</span>
              </header>
              <p className="parte-peso">
                <b>{p.faixa}</b> · {p.resumo}
              </p>
              <ul className="chips">
                {p.temas.map((t) => <li key={t}>{t}</li>)}
              </ul>
            </article>
          ))}
        </div>
        <p className="centro pesos-redacao">🎯 Regra do edital: nota final = objetiva (até 8,0) + títulos (até 2,0). Abaixo de 4,0 na objetiva, o candidato é eliminado.</p>
      </div>
    </section>
  );
}
