/* =====================================================
   CONFIGURAÇÃO: edite só este bloco antes de publicar
   ===================================================== */
export const CONFIG = {
  // Link de checkout da Cakto. Se ficar vazio, os botões levam à seção da oferta.
  checkout: "https://pay.cakto.com.br/ac667zh_1504606",
  preco: "R$ 27,99",              // preço à vista
  parcelas: "6x de R$ 5,22",      // parcelamento configurado na Cakto
  numParcelas: "6x de",           // parcelas em destaque
  valorParcela: "R$ 5,22",        // valor da parcela em destaque
  precoDe: "",                    // preço anterior REAL (deixe vazio se não existir: preço "de" falso é propaganda enganosa)
  email: "gdsoftwareoficial@gmail.com",
  politica: "./privacidade/",
  termos: "./termos/",
  razaoSocial: "GD SOFTWARE",
  cnpj: "63.787.420/0001-80",
  dataProva: "17/01/2027",
};

/* Link do checkout com os parâmetros de campanha da visita (utm_*, src, sck),
   para a plataforma de pagamento saber de qual anúncio veio cada venda. */
export function linkCheckout() {
  if (!CONFIG.checkout) return "#oferta";
  const url = new URL(CONFIG.checkout);
  new URLSearchParams(window.location.search).forEach((valor, chave) => {
    if ((/^utm_/.test(chave) || chave === "src" || chave === "sck") && !url.searchParams.has(chave)) {
      url.searchParams.set(chave, valor);
    }
  });
  return url.toString();
}
