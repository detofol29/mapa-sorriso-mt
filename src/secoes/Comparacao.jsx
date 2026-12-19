import { useState } from "react";
import { TEXTO_LEI } from "../dados.js";

export default function Comparacao() {
  const [pos, setPos] = useState(50);
  return (
    <section className="sec comparacao">
      <div className="wrap">
        <div className="centro">
          <h2>Texto corrido ou mapa mental?</h2>
          <p className="lead">
            À esquerda, o texto corrido de sempre, o mesmo das leis e decretos intermináveis. À direita, o mapa mental. Arraste e
            compare.
          </p>
        </div>
        <div className="comp" style={{ "--pos": `${pos}%` }}>
          <img src="./img/mapa-037.webp" alt="O mesmo assunto organizado em mapa mental: LDB, garantias da educação especial (art. 59)" width="952" height="1348" loading="lazy" />
          <div className="comp-texto" aria-hidden="true">
            <p className="comp-rotulo">Lei nº 9.394/1996 (LDB)</p>
            {TEXTO_LEI.map((t) => (
              <p key={t.slice(0, 12)}>{t}</p>
            ))}
          </div>
          <div className="comp-linha" aria-hidden="true"><span>⟷</span></div>
          <input
            type="range"
            min="0"
            max="100"
            value={pos}
            onChange={(e) => setPos(Number(e.target.value))}
            aria-label="Arraste para comparar o texto da lei com o mapa mental"
          />
        </div>
        <p className="centro comp-nota">
          O conteúdo é o mesmo, e a norma continua sendo a fonte. <b>A diferença é quanto disso fica na sua memória no dia da prova.</b>
        </p>
        <p className="centro comp-credito">Texto à esquerda: Lei nº 9.394/1996 (LDB), art. 59 (fonte pública). À direita: mapa 37.</p>
      </div>
    </section>
  );
}
