// Conteúdo da página. Tudo aqui foi conferido no PDF (capa, sumário nas pp. 2-3 e mapas 110 a 120)
// e no Edital do Processo Seletivo Simplificado nº 002/2026 da Prefeitura Municipal de Sorriso-MT.

export const PRODUTO = {
  nome: "Mapa da Aprovação · Sorriso-MT 2027",
  totalMapas: 120,
  paginas: 123,
  concurso: "Processo Seletivo Simplificado · Profissional de Apoio Escolar · Prefeitura de Sorriso-MT",
  edital: "Edital PSS nº 002/2026",
};

export const PARTES = [
  {
    n: "Bloco 1", titulo: "Constituição Federal de 1988", mapas: 19, faixa: "Mapas 01 a 19", resumo: "direitos fundamentais e educação", cor: "amarelo",
    temas: [
      "Direitos fundamentais e suas dimensões",
      "Art. 5º: igualdade, liberdades e garantias",
      "Remédios constitucionais",
      "Direitos sociais e dos trabalhadores",
      "Nacionalidade e direitos políticos",
      "Educação: arts. 205, 206 e 208",
      "AEE preferencialmente na rede regular",
      "Fundeb e Plano Nacional de Educação",
      "Criança, adolescente e PcD (art. 227)",
    ],
  },
  {
    n: "Bloco 2", titulo: "LDB · Lei nº 9.394/1996", mapas: 22, faixa: "Mapas 20 a 41", resumo: "da educação infantil à educação especial", cor: "laranja",
    temas: [
      "Princípios e fins da educação",
      "Dever do Estado e direito público subjetivo",
      "Organização da educação nacional",
      "Gestão democrática",
      "Avaliação, frequência e recuperação",
      "Currículo e BNCC",
      "Etapas e modalidades, EJA e educação do campo",
      "Educação especial (arts. 58 a 60-B)",
      "Profissionais e recursos da educação",
    ],
  },
  {
    n: "Bloco 3", titulo: "LBI · Lei nº 13.146/2015", mapas: 26, faixa: "Mapas 42 a 67", resumo: "inclusão e o profissional de apoio", cor: "rosa",
    temas: [
      "Quem é pessoa com deficiência (art. 2º)",
      "Acessibilidade, desenho universal e barreiras",
      "Profissional de apoio escolar (art. 3º, XIII)",
      "Apoio escolar × atendente pessoal × acompanhante",
      "Atendimento prioritário",
      "Direito à educação (arts. 27 a 30)",
      "Escolas privadas e Libras",
      "Comunicação e tecnologia assistiva",
      "Crimes e infrações administrativas",
    ],
  },
  {
    n: "Bloco 4", titulo: "Lei nº 12.764/2012 · TEA", mapas: 11, faixa: "Mapas 68 a 78", resumo: "a Lei Berenice Piana", cor: "roxo",
    temas: [
      "TEA é deficiência para todos os efeitos legais",
      "Diretrizes e direitos (arts. 2º e 3º)",
      "Acompanhante especializado na classe comum",
      "Ciptea: a carteira de identificação",
      "Recusa de matrícula: multa e perda do cargo",
      "Decreto nº 8.368/2014",
      "TEA na escola: níveis de suporte",
    ],
  },
  {
    n: "Bloco 5", titulo: "LGPD · Lei nº 13.709/2018", mapas: 15, faixa: "Mapas 79 a 93", resumo: "os dados dos alunos na escola", cor: "azul",
    temas: [
      "Conceitos essenciais e agentes de tratamento",
      "Os 10 princípios (art. 6º)",
      "Bases legais e consentimento",
      "Dados sensíveis (art. 11)",
      "Dados de crianças e adolescentes (art. 14)",
      "LGPD na escola: casos práticos",
      "Direitos do titular, incidentes e sanções",
      "ECA Digital e a proteção on-line",
    ],
  },
  {
    n: "Bloco 6", titulo: "Decreto nº 12.686/2025", mapas: 16, faixa: "Mapas 94 a 109", resumo: "com as mudanças do Decreto nº 12.773/2025", cor: "verde",
    temas: [
      "Política Nacional de Educação Especial Inclusiva",
      "Público, princípios e diretrizes",
      "AEE: conceito e regras de oferta",
      "Estudo de caso (art. 11)",
      "PAEE e PEI (art. 12)",
      "Profissional de apoio escolar no decreto (art. 14)",
      "Formação continuada: 180 h e 360 h",
      "O que mudou com o Decreto nº 12.773/2025",
    ],
  },
  {
    n: "Bloco 7", titulo: "Lei Municipal nº 3.961/2026 e atribuições", mapas: 8, faixa: "Mapas 110 a 117", resumo: "a função de PAE em Sorriso", cor: "amarelo",
    temas: [
      "A função de PAE na rede municipal",
      "Contratação temporária: LC nº 474/2025",
      "Requisitos para a contratação",
      "Prova objetiva, títulos e classificação",
      "Locomoção, higiene e alimentação",
      "Comunicação, interação e tecnologia",
      "PEI, diário de bordo e colaboração",
      "O que o PAE não faz",
    ],
  },
  {
    n: "Bloco 8", titulo: "Revisão final", mapas: 3, faixa: "Mapas 118 a 120", resumo: "para a véspera da prova", cor: "laranja",
    temas: [
      "Quadro comparativo das leis",
      "Prazos, números e percentuais que caem",
      "Revisão-relâmpago: certo ou errado",
    ],
  },
];

// Imagens geradas por scripts/gerar_previas.py
export const AMOSTRAS = [
  { n: 2, legenda: "Mapa 02 · CF/88: características e dimensões dos direitos" },
  { n: 15, legenda: "Mapa 15 · AEE preferencialmente na rede regular (art. 208, III)" },
  { n: 29, legenda: "Mapa 29 · LDB: avaliação, frequência e recuperação" },
  { n: 37, legenda: "Mapa 37 · LDB: garantias da educação especial (art. 59)" },
  { n: 47, legenda: "Mapa 47 · LBI: profissional de apoio escolar (art. 3º, XIII)" },
  { n: 48, legenda: "Mapa 48 · Apoio escolar × atendente pessoal × acompanhante" },
  { n: 54, legenda: "Mapa 54 · LBI, art. 28: projeto pedagógico e AEE" },
  { n: 73, legenda: "Mapa 73 · Lei do TEA: acompanhante especializado" },
  { n: 87, legenda: "Mapa 87 · LGPD: dados de crianças e adolescentes" },
  { n: 102, legenda: "Mapa 102 · Decreto nº 12.686/2025: PAEE e PEI" },
  { n: 104, legenda: "Mapa 104 · O profissional de apoio no decreto (art. 14)" },
  { n: 114, legenda: "Mapa 114 · Atribuições: locomoção, higiene e alimentação" },
].map((a) => ({ ...a, src: `./img/mapa-${String(a.n).padStart(3, "0")}.webp` }));

export const DORES = [
  "Sete normas para estudar e pouco tempo até janeiro",
  "LDB, LBI e Decreto 12.686 que parecem dizer a mesma coisa",
  "Lê o artigo, relê e esquece os números e percentuais",
  "Confunde apoio escolar, atendente pessoal e acompanhante",
  "Só 10 questões: cada erro custa 0,8 ponto",
  "Resumo próprio que nunca termina",
];

export const ANATOMIA = [
  { titulo: "Conceito-chave e ideia central", texto: "O tema explicado em duas caixas no topo da página, com uma ilustração: você pega o fio da meada antes dos detalhes.", ico: "🔑" },
  { titulo: "Blocos coloridos com o conteúdo", texto: "O assunto dividido em colunas visuais, com ícones e o artigo da lei: a memória grava a estrutura, não o texto corrido.", ico: "🧩" },
  { titulo: "Como cai, pegadinhas e exemplo na escola", texto: "O jeito que a banca cobra o tema, as pegadinhas marcadas antes da prova e um exemplo prático da rotina escolar.", ico: "⚠️" },
  { titulo: "Para fixar e base legal", texto: "A frase-resumo com checkboxes para marcar o que já domina e, no rodapé, a base legal de cada mapa.", ico: "✅" },
];

export const PERFIS = [
  { titulo: "Trabalha o dia inteiro e estuda à noite", texto: "Um tema por página, direto ao ponto, no tempo que cabe na sua rotina." },
  { titulo: "Vai fazer a prova de 17 de janeiro", texto: "O Edital PSS nº 002/2026 de Sorriso completo, nas 7 normas cobradas, sem adaptação genérica." },
  { titulo: "Quer trabalhar com inclusão na escola", texto: "O que o profissional de apoio faz, o que não faz e como atua com o professor e o PEI, mapa a mapa." },
  { titulo: "Confunde LDB, LBI, Lei do TEA e Decreto", texto: "Cada regra no seu mapa, com as pegadinhas que evitam a troca entre as leis e os números." },
  { titulo: "Faz resumo próprio e não termina nunca", texto: "Os 120 mapas já estão prontos. Use as horas que sobram para resolver questões." },
  { titulo: "Gosta de estudar no papel ou na tela", texto: "Formato A4, feito para ler no celular/computador ou imprimir nítido e anotar por cima." },
];

export const BENEFICIOS = [
  "100% baseado no Edital PSS nº 002/2026 da Prefeitura de Sorriso-MT: as 7 normas do conteúdo de Profissional de Apoio Escolar",
  "120 mapas em 123 páginas: um tema do edital por página, com a base legal no rodapé",
  "LBI, Lei do TEA, Decreto nº 12.686/2025 e Lei Municipal nº 3.961/2026 já mapeados artigo por artigo",
  "As atribuições do PAE e os limites da função, como o edital cobra",
  "A pegadinha de prova destacada no bloco Pegadinhas de cada mapa",
  "3 mapas de revisão final: quadro das leis, números que caem e certo ou errado",
  "Sumário clicável e formato A4 para ler no celular, tablet, computador ou imprimir e anotar",
];

export const INCLUI = [
  { b: "120 mapas mentais", t: "de uma página, cobrindo as 7 normas do edital em 8 blocos" },
  { b: "19 mapas da Constituição e 22 da LDB", t: "a base de direitos e de educação que a prova cobra" },
  { b: "26 mapas da LBI e 11 da Lei do TEA", t: "inclusão, acessibilidade e o papel do profissional de apoio" },
  { b: "15 da LGPD e 16 do Decreto nº 12.686/2025", t: "dados dos alunos, AEE, estudo de caso, PAEE e PEI" },
  { b: "8 mapas da Lei Municipal nº 3.961/2026 e do edital", t: "a função em Sorriso, requisitos, prova e atribuições" },
  { b: "3 mapas de revisão final + sumário clicável", t: "para a véspera da prova, no celular, no computador ou impresso" },
];

export const PASSOS = [
  { titulo: "Pague com Pix ou cartão", texto: "Pagamento único e seguro, processado pela plataforma de pagamento." },
  { titulo: "Receba no seu e-mail", texto: "Assim que o pagamento é aprovado, o acesso ao PDF chega no e-mail da compra. Confira também o spam." },
  { titulo: "Estude onde quiser", texto: "Abra no celular, no computador ou imprima em A4 quantas vezes quiser para o seu estudo." },
];

export const FAQ = [
  { p: "Está atualizado para o edital de Sorriso?", r: ["Sim. Os 120 mapas foram produzidos especificamente a partir do Edital do Processo Seletivo Simplificado nº 002/2026 da Prefeitura Municipal de Sorriso-MT, para a função de Profissional de Apoio Escolar, incluindo normas recentes como o Decreto nº 12.686/2025 (com as mudanças do Decreto nº 12.773/2025) e a Lei Municipal nº 3.961/2026."] },
  { p: "Serve para as jornadas de 20 h e de 40 h?", r: ["Sim. O material cobre o conteúdo da função de Profissional de Apoio Escolar, que é o mesmo para as jornadas de 20 h e de 40 h semanais."] },
  { p: "Em que formato recebo o material?", r: ["Um único PDF de 123 páginas em formato A4, com sumário clicável. Abre no celular, no tablet e no computador, e imprime nítido."] },
  { p: "Como e quando recebo o acesso?", r: ["Logo após a confirmação do pagamento, o acesso chega no e-mail informado na compra. No Pix, a confirmação costuma ser imediata; no cartão, assim que a operadora aprova."] },
  { p: "Já estudo por apostila ou videoaula. Serve para mim?", r: ["Serve, e é o uso mais comum: a teoria apresenta o conteúdo, o mapa fixa. Principalmente no Decreto nº 12.686/2025 e na Lei Municipal nº 3.961/2026, que muitos materiais gerais ainda não cobrem a fundo, você ganha velocidade para revisar cada tema em minutos."] },
  { p: "Mapa pronto funciona? Não é melhor fazer o meu?", r: ["Fazer um bom mapa leva horas por tema, e o edital soma 7 normas distribuídas em 120 mapas. Com o mapa pronto, você anota por cima do seu jeito e usa essas horas para fazer questões."] },
  { p: "O material garante aprovação?", r: ["Não. Nenhum material garante aprovação, que depende do seu estudo, da concorrência e da prova. Os mapas ajudam a organizar e a revisar com mais eficiência.", "Eles também não substituem a leitura do edital e dos textos normativos oficiais."] },
  { p: "Tem vínculo com a Prefeitura de Sorriso?", r: ["Não. É um material independente e autoral, sem vínculo com a Prefeitura Municipal de Sorriso-MT, com a comissão do processo seletivo ou com qualquer órgão público. Os exemplos \"como cai\" e as frases de revisão são criados por nós e não são questões de provas anteriores."] },
  { p: "Posso imprimir ou compartilhar?", r: ["Pode imprimir para o seu estudo pessoal. O arquivo é individual: não é permitido revender, redistribuir ou publicar o material."] },
  { p: "Quais são as formas de pagamento?", r: [] }, // preenchida com o CONFIG em Faq.jsx
  { p: "Como funciona a garantia?", r: ["Você tem 7 dias corridos a partir da compra para pedir o reembolso integral pela plataforma de pagamento, sem precisar justificar."] },
];

// Lei nº 9.394/1996 (LDB), art. 59 (texto compilado, planalto.gov.br): o mesmo conteúdo do mapa 37.
export const TEXTO_LEI = [
  "Art. 59. Os sistemas de ensino assegurarão aos educandos com deficiência, transtornos globais do desenvolvimento e altas habilidades ou superdotação:",
  "I - currículos, métodos, técnicas, recursos educativos e organização específicos, para atender às suas necessidades;",
  "II - terminalidade específica para aqueles que não puderem atingir o nível exigido para a conclusão do ensino fundamental, em virtude de suas deficiências, e aceleração para concluir em menor tempo o programa escolar para os superdotados;",
  "III - professores com especialização adequada em nível médio ou superior, para atendimento especializado, bem como professores do ensino regular capacitados para a integração desses educandos nas classes comuns;",
  "IV - educação especial para o trabalho, visando a sua efetiva integração na vida em sociedade, inclusive condições adequadas para os que não revelarem capacidade de inserção no trabalho competitivo, mediante articulação com os órgãos oficiais afins, bem como para aqueles que apresentam uma habilidade superior nas áreas artística, intelectual ou psicomotora;",
  "V - acesso igualitário aos benefícios dos programas sociais suplementares disponíveis para o respectivo nível do ensino regular.",
];
