import { linkCheckout } from "./config.js";

// O InitiateCheckout do Meta Pixel fica a cargo do pixel configurado na Cakto, que abre o checkout:
// por isso o botão é só um link, e disparar o evento aqui também o duplicaria.
export default function Cta({ children = "QUERO OS 120 MAPAS", grande = false, className = "" }) {
  return (
    <a className={`btn${grande ? " btn-grande" : ""} ${className}`} href={linkCheckout()}>
      {children}
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6" /></svg>
    </a>
  );
}
