import Cta from "../Cta.jsx";

export default function Fecho() {
  return (
    <section className="fecho">
      <div className="wrap centro">
        <p className="fecho-olho">A PROVA É DIA 17 DE JANEIRO</p>
        <h2>
          As horas de estudo passam. <span className="hl">A vaga na rede municipal de Sorriso fica.</span>
        </h2>
        <p className="lead">120 mapas, as 7 normas do edital em 8 blocos, um tema por página.</p>
        <Cta grande />
        <p className="fecho-micro">Acesso imediato · Pagamento único · Garantia de 7 dias</p>
      </div>
    </section>
  );
}
