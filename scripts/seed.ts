import { db } from "../lib/db/src/index.js";
import {
  politiciansTable,
  promisesTable,
  evidenceTable,
  timelineTable,
} from "../lib/db/src/schema/index.js";

async function seed() {
  console.log("Seeding database...");

  await db.delete(timelineTable);
  await db.delete(evidenceTable);
  await db.delete(promisesTable);
  await db.delete(politiciansTable);

  const [lula] = await db
    .insert(politiciansTable)
    .values({
      id: "lula",
      name: "Luiz Inácio Lula da Silva",
      role: "Presidente da República",
      party: "PT",
      state: "SP",
      mandateStart: 2023,
      mandateEnd: 2026,
      photoUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d5/Lula_-_foto_oficial_2023.jpg/440px-Lula_-_foto_oficial_2023.jpg",
      bio: "Luiz Inácio Lula da Silva, nascido em 1945 em Garanhuns (PE), é metalúrgico e político, terceiro presidente eleito pelo PT. Conhecido por suas políticas sociais no primeiro e segundo mandatos, retornou à presidência em 2023 com foco na redução das desigualdades, transição energética e reindustrialização do país.",
    })
    .returning();

  const [marina] = await db
    .insert(politiciansTable)
    .values({
      id: "marina",
      name: "Marina Silva",
      role: "Ministra do Meio Ambiente",
      party: "Rede",
      state: "AC",
      mandateStart: 2023,
      mandateEnd: 2026,
      photoUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/79/Marina_Silva_foto_oficial.jpg/440px-Marina_Silva_foto_oficial.jpg",
      bio: "Marina Silva, nascida em 1958 no Acre, é ambientalista, ex-senadora e ministra do Meio Ambiente. Filha de seringueiros, tornou-se um dos maiores nomes da política ambiental do Brasil. Em seu terceiro mandato como ministra, lidera a agenda de desmatamento zero e transição ecológica.",
    })
    .returning();

  const [tarcisio] = await db
    .insert(politiciansTable)
    .values({
      id: "tarcisio",
      name: "Tarcísio de Freitas",
      role: "Governador de São Paulo",
      party: "Republicanos",
      state: "SP",
      mandateStart: 2023,
      mandateEnd: 2026,
      photoUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9e/Tarcisio_de_Freitas_2022.jpg/440px-Tarcisio_de_Freitas_2022.jpg",
      bio: "Tarcísio Gomes de Freitas, nascido em 1975, é engenheiro e político. Ex-ministro da Infraestrutura (2019-2022), elegeu-se governador de São Paulo em 2022 com foco em segurança pública, concessões de infraestrutura e gestão eficiente do maior estado do Brasil.",
    })
    .returning();

  // ---- LULA PROMISES ----
  const lulaPromises = await db
    .insert(promisesTable)
    .values([
      {
        id: "lula-p1",
        politicianId: lula.id,
        text: "Construir 2 milhões de unidades habitacionais pelo programa Minha Casa Minha Vida até 2026",
        category: "habitacao",
        status: "em_andamento",
        deadline: 2026,
        confidence: 72,
        action: "Construir 2 milhões de unidades habitacionais",
        quantity: 2000000,
        unit: "unidades",
        justification: "O programa Minha Casa Minha Vida foi relançado e 800 mil unidades foram contratadas até 2024 — 40% da meta de 2 milhões. O progresso é real, mas o ritmo precisará ser acelerado para cumprir a promessa integral até 2026. A confiabilidade é moderada dado o histórico de atrasos em obras habitacionais.",
      },
      {
        id: "lula-p2",
        politicianId: lula.id,
        text: "Zerar o desmatamento da Amazônia até 2030, com metas intermediárias anuais",
        category: "saude",
        status: "em_andamento",
        deadline: 2030,
        confidence: 61,
        action: "Zerar desmatamento da Amazônia",
        quantity: null,
        unit: null,
      },
      {
        id: "lula-p3",
        politicianId: lula.id,
        text: "Criar 2 milhões de vagas em creches públicas para crianças de 0 a 3 anos",
        category: "educacao",
        status: "em_andamento",
        deadline: 2026,
        confidence: 55,
        action: "Criar 2 milhões de vagas em creches públicas",
        quantity: 2000000,
        unit: "vagas",
      },
      {
        id: "lula-p4",
        politicianId: lula.id,
        text: "Reajustar o salário mínimo acima da inflação todos os anos do mandato",
        category: "saude",
        status: "concluida",
        deadline: 2026,
        confidence: 95,
        action: "Reajustar salário mínimo acima da inflação",
        quantity: null,
        unit: null,
        justification: "A promessa de reajuste real do salário mínimo foi cumprida integralmente. Em 2023, o salário passou de R$1.302 para R$1.320 (ganho real de 1,26%), e em 2024 chegou a R$1.412. Há evidências documentadas e publicadas pelo Ministério do Trabalho que confirmam o cumprimento em ambos os anos do mandato avaliados.",
      },
      {
        id: "lula-p5",
        politicianId: lula.id,
        text: "Retomar obras do programa Farmácia Popular com 30 mil pontos de distribuição",
        category: "saude",
        status: "concluida",
        deadline: 2024,
        confidence: 88,
        action: "Retomar programa Farmácia Popular",
        quantity: 30000,
        unit: "pontos",
      },
      {
        id: "lula-p6",
        politicianId: lula.id,
        text: "Construir 100 novas unidades básicas de saúde (UBS) por ano",
        category: "saude",
        status: "em_andamento",
        deadline: 2026,
        confidence: 67,
        action: "Construir 100 UBS por ano",
        quantity: 100,
        unit: "UBS/ano",
      },
      {
        id: "lula-p7",
        politicianId: lula.id,
        text: "Retomar o programa de aceleração do crescimento (PAC) com R$1,7 trilhão em investimentos",
        category: "mobilidade",
        status: "em_andamento",
        deadline: 2026,
        confidence: 74,
        action: "Retomar PAC com R$1,7 trilhão",
        quantity: null,
        unit: null,
      },
      {
        id: "lula-p8",
        politicianId: lula.id,
        text: "Universalizar o acesso à internet banda larga em escolas públicas até 2024",
        category: "educacao",
        status: "sem_evidencias",
        deadline: 2024,
        confidence: 32,
        action: "Universalizar internet em escolas públicas",
        quantity: null,
        unit: null,
      },
      {
        id: "lula-p9",
        politicianId: lula.id,
        text: "Concluir obras do metrô de Fortaleza, Salvador e Cuiabá até 2025",
        category: "mobilidade",
        status: "sem_evidencias",
        deadline: 2025,
        confidence: 28,
        action: "Concluir metrôs de Fortaleza, Salvador e Cuiabá",
        quantity: null,
        unit: null,
      },
      {
        id: "lula-p10",
        politicianId: lula.id,
        text: "Ampliar Bolsa Família para 21 milhões de famílias com pagamento mínimo de R$600",
        category: "habitacao",
        status: "concluida",
        deadline: 2023,
        confidence: 97,
        action: "Ampliar Bolsa Família para 21 milhões de famílias",
        quantity: 21000000,
        unit: "famílias",
        justification: "A promessa de ampliar o Bolsa Família para 21 milhões de famílias foi cumprida rapidamente após a posse. Em março de 2023, 21,8 milhões de famílias já recebiam o benefício mínimo de R$600. A evidência é robusta, com dados do Ministério do Desenvolvimento Social confirmando os números.",
      },
      {
        id: "lula-p11",
        politicianId: lula.id,
        text: "Criar 500 mil vagas no ensino profissionalizante e técnico até 2026",
        category: "educacao",
        status: "em_andamento",
        deadline: 2026,
        confidence: 58,
        action: "Criar 500 mil vagas no ensino técnico",
        quantity: 500000,
        unit: "vagas",
      },
    ])
    .returning();

  // ---- MARINA PROMISES ----
  const marinaPromises = await db
    .insert(promisesTable)
    .values([
      {
        id: "marina-p1",
        politicianId: marina.id,
        text: "Reduzir desmatamento na Amazônia em 80% até 2025 em relação à média 2019-2022",
        category: "saude",
        status: "em_andamento",
        deadline: 2025,
        confidence: 71,
        action: "Reduzir desmatamento amazônico em 80%",
        quantity: 80,
        unit: "%",
      },
      {
        id: "marina-p2",
        politicianId: marina.id,
        text: "Criar 15 novas unidades de conservação federais até 2026",
        category: "saude",
        status: "em_andamento",
        deadline: 2026,
        confidence: 63,
        action: "Criar 15 novas unidades de conservação",
        quantity: 15,
        unit: "UCs",
      },
      {
        id: "marina-p3",
        politicianId: marina.id,
        text: "Demarcar 10 terras indígenas na Amazônia até 2024",
        category: "habitacao",
        status: "concluida",
        deadline: 2024,
        confidence: 82,
        action: "Demarcar 10 terras indígenas",
        quantity: 10,
        unit: "terras",
      },
      {
        id: "marina-p4",
        politicianId: marina.id,
        text: "Implantar sistema de monitoramento em tempo real do desmatamento em 100% da Amazônia",
        category: "saude",
        status: "concluida",
        deadline: 2023,
        confidence: 90,
        action: "Monitoramento em tempo real 100% da Amazônia",
        quantity: 100,
        unit: "%",
        justification: "A implementação do monitoramento em tempo real de 100% da Amazônia foi concluída. O sistema PRODES/DETER do INPE cobre integralmente o bioma e disponibiliza dados públicos com frequência quase diária. Esta é uma das entregas mais verificáveis da atual gestão ambiental.",
      },
      {
        id: "marina-p5",
        politicianId: marina.id,
        text: "Regularizar 500 mil propriedades rurais no Cadastro Ambiental Rural (CAR) até 2026",
        category: "habitacao",
        status: "sem_evidencias",
        deadline: 2026,
        confidence: 35,
        action: "Regularizar 500 mil propriedades no CAR",
        quantity: 500000,
        unit: "propriedades",
      },
      {
        id: "marina-p6",
        politicianId: marina.id,
        text: "Eliminar o desmatamento ilegal no Cerrado até 2030",
        category: "saude",
        status: "em_andamento",
        deadline: 2030,
        confidence: 55,
        action: "Zerar desmatamento ilegal no Cerrado",
        quantity: null,
        unit: null,
      },
      {
        id: "marina-p7",
        politicianId: marina.id,
        text: "Recuperar 2 milhões de hectares de florestas degradadas até 2030 pelo Plano ABC+",
        category: "saude",
        status: "sem_evidencias",
        deadline: 2030,
        confidence: 40,
        action: "Recuperar 2 milhões de hectares de florestas",
        quantity: 2000000,
        unit: "hectares",
      },
      {
        id: "marina-p8",
        politicianId: marina.id,
        text: "Ampliar financiamento para bioeconomia com R$10 bilhões em crédito rural verde até 2026",
        category: "educacao",
        status: "em_andamento",
        deadline: 2026,
        confidence: 68,
        action: "R$10 bilhões em crédito rural verde",
        quantity: 10,
        unit: "bilhões R$",
      },
      {
        id: "marina-p9",
        politicianId: marina.id,
        text: "Fortalecer IBAMA com contratação de 3 mil servidores até 2025",
        category: "seguranca",
        status: "em_andamento",
        deadline: 2025,
        confidence: 60,
        action: "Contratar 3 mil servidores para o IBAMA",
        quantity: 3000,
        unit: "servidores",
      },
      {
        id: "marina-p10",
        politicianId: marina.id,
        text: "Implementar mercado voluntário de carbono com marco legal aprovado",
        category: "educacao",
        status: "concluida",
        deadline: 2024,
        confidence: 85,
        action: "Aprovar marco legal do mercado de carbono",
        quantity: null,
        unit: null,
      },
    ])
    .returning();

  // ---- TARCÍSIO PROMISES ----
  const tarcisioPromises = await db
    .insert(promisesTable)
    .values([
      {
        id: "tarcisio-p1",
        politicianId: tarcisio.id,
        text: "Reduzir o número de homicídios em São Paulo em 30% até 2026",
        category: "seguranca",
        status: "em_andamento",
        deadline: 2026,
        confidence: 62,
        action: "Reduzir homicídios em SP em 30%",
        quantity: 30,
        unit: "%",
      },
      {
        id: "tarcisio-p2",
        politicianId: tarcisio.id,
        text: "Construir 10 novas unidades prisionais para reduzir superlotação carcerária",
        category: "seguranca",
        status: "sem_evidencias",
        deadline: 2026,
        confidence: 33,
        action: "Construir 10 novas unidades prisionais",
        quantity: 10,
        unit: "unidades",
      },
      {
        id: "tarcisio-p3",
        politicianId: tarcisio.id,
        text: "Concluir a linha 17-Ouro do metrô de São Paulo (aeroporto de Congonhas) até 2026",
        category: "mobilidade",
        status: "em_andamento",
        deadline: 2026,
        confidence: 69,
        action: "Concluir Linha 17-Ouro do metrô de SP",
        quantity: null,
        unit: null,
      },
      {
        id: "tarcisio-p4",
        politicianId: tarcisio.id,
        text: "Pavimentar 5 mil km de estradas municipais no interior do estado",
        category: "mobilidade",
        status: "em_andamento",
        deadline: 2026,
        confidence: 73,
        action: "Pavimentar 5 mil km de estradas municipais",
        quantity: 5000,
        unit: "km",
      },
      {
        id: "tarcisio-p5",
        politicianId: tarcisio.id,
        text: "Ampliar o número de leitos de UTI no SUS em 2 mil até 2025",
        category: "saude",
        status: "concluida",
        deadline: 2025,
        confidence: 84,
        action: "Ampliar 2 mil leitos de UTI no SUS-SP",
        quantity: 2000,
        unit: "leitos",
        justification: "A meta de ampliar 2 mil leitos de UTI no SUS-SP foi atingida, com 2.100 novos leitos habilitados até março de 2024. A Secretaria de Saúde do Estado publicou relatório detalhando a distribuição por região. A promessa foi cumprida dentro do prazo.",
      },
      {
        id: "tarcisio-p6",
        politicianId: tarcisio.id,
        text: "Criar 100 mil vagas em cursos técnicos gratuitos pelo programa Novotec Expresso",
        category: "educacao",
        status: "concluida",
        deadline: 2024,
        confidence: 91,
        action: "Criar 100 mil vagas em cursos técnicos",
        quantity: 100000,
        unit: "vagas",
        justification: "O programa Novotec Expresso superou a meta de 100 mil vagas, atingindo 105 mil formados em cursos técnicos gratuitos em 2023-2024. Há evidências documentadas pela Secretaria de Educação do Estado de São Paulo. Esta é uma das promessas melhor cumpridas do governador no campo educacional.",
      },
      {
        id: "tarcisio-p7",
        politicianId: tarcisio.id,
        text: "Construir 50 novas escolas estaduais de período integral até 2026",
        category: "educacao",
        status: "em_andamento",
        deadline: 2026,
        confidence: 66,
        action: "Construir 50 escolas de período integral",
        quantity: 50,
        unit: "escolas",
      },
      {
        id: "tarcisio-p8",
        politicianId: tarcisio.id,
        text: "Regularizar 300 mil habitações em assentamentos precários na Grande São Paulo",
        category: "habitacao",
        status: "sem_evidencias",
        deadline: 2026,
        confidence: 29,
        action: "Regularizar 300 mil habitações em assentamentos",
        quantity: 300000,
        unit: "habitações",
      },
      {
        id: "tarcisio-p9",
        politicianId: tarcisio.id,
        text: "Ampliar o programa SP Habitação com 150 mil unidades do CDHU até 2026",
        category: "habitacao",
        status: "em_andamento",
        deadline: 2026,
        confidence: 57,
        action: "150 mil unidades habitacionais pelo CDHU",
        quantity: 150000,
        unit: "unidades",
      },
      {
        id: "tarcisio-p10",
        politicianId: tarcisio.id,
        text: "Implementar câmeras de monitoramento em todos os 645 municípios paulistas",
        category: "seguranca",
        status: "sem_evidencias",
        deadline: 2025,
        confidence: 22,
        action: "Câmeras de monitoramento em todos os municípios",
        quantity: 645,
        unit: "municípios",
      },
      {
        id: "tarcisio-p11",
        politicianId: tarcisio.id,
        text: "Concluir 3 novos trechos do Rodoanel Metropolitano de São Paulo",
        category: "mobilidade",
        status: "sem_evidencias",
        deadline: 2026,
        confidence: 31,
        action: "Concluir 3 novos trechos do Rodoanel",
        quantity: 3,
        unit: "trechos",
      },
    ])
    .returning();

  // ---- EVIDENCE for key promises ----
  // Lula - Salário Mínimo (concluida)
  await db.insert(evidenceTable).values([
    {
      id: "lula-p4-e1",
      promiseId: lulaPromises[3].id,
      title: "Decreto do Salário Mínimo 2024",
      sourceUrl: "https://www.gov.br/trabalho-e-emprego/noticias/2024/01/salario-minimo-2024",
      date: "2024-01-01",
      description: "O governo federal fixou o salário mínimo em R$1.412 em 2024, representando aumento real acima da inflação conforme prometido.",
    },
    {
      id: "lula-p4-e2",
      promiseId: lulaPromises[3].id,
      title: "Reajuste do Salário Mínimo 2023",
      sourceUrl: "https://www.gov.br/trabalho-e-emprego/noticias/2023/05/salario-minimo-2023",
      date: "2023-05-01",
      description: "Em maio de 2023, o salário mínimo foi reajustado para R$1.320, com ganho real de 1,26% acima da inflação.",
    },
  ]);

  // Lula - Bolsa Família (concluida)
  await db.insert(evidenceTable).values([
    {
      id: "lula-p10-e1",
      promiseId: lulaPromises[9].id,
      title: "Expansão do Bolsa Família",
      sourceUrl: "https://www.gov.br/mds/pt-br/noticias/2023/marco/bolsa-familia-2023",
      date: "2023-03-20",
      description: "O programa Bolsa Família foi relançado em março de 2023, atingindo 21,8 milhões de famílias beneficiadas com valor mínimo de R$600.",
    },
  ]);

  // Lula - Minha Casa Minha Vida (em_andamento)
  await db.insert(evidenceTable).values([
    {
      id: "lula-p1-e1",
      promiseId: lulaPromises[0].id,
      title: "Lançamento do MCMV 2023",
      sourceUrl: "https://www.gov.br/cidades/pt-br/assuntos/habitacao/minha-casa-minha-vida",
      date: "2023-07-14",
      description: "O programa Minha Casa Minha Vida foi relançado com meta de 2 milhões de unidades. Até 2024, foram contratadas 800 mil unidades.",
    },
  ]);

  // Marina - Sistema de monitoramento (concluida)
  await db.insert(evidenceTable).values([
    {
      id: "marina-p4-e1",
      promiseId: marinaPromises[3].id,
      title: "PRODES 2023: Desmatamento sob monitoramento integral",
      sourceUrl: "https://www.inpe.br/noticias/noticia.php?Cod_Noticia=6056",
      date: "2023-11-30",
      description: "O INPE confirmou cobertura de 100% da Amazônia pelo sistema PRODES, com dados disponibilizados mensalmente pelo DETER.",
    },
  ]);

  // Marina - Demarcação terras indígenas (concluida)
  await db.insert(evidenceTable).values([
    {
      id: "marina-p3-e1",
      promiseId: marinaPromises[2].id,
      title: "Demarcação de Terras Indígenas 2023-2024",
      sourceUrl: "https://www.funai.gov.br/index.php/comunicacao/noticias/6789",
      date: "2024-01-22",
      description: "O governo federal homologou 14 terras indígenas na Amazônia entre 2023 e 2024, superando a meta de 10 demarcações.",
    },
  ]);

  // Tarcísio - Novotec (concluida)
  await db.insert(evidenceTable).values([
    {
      id: "tarcisio-p6-e1",
      promiseId: tarcisioPromises[5].id,
      title: "Novotec Expresso atinge meta de 100 mil vagas",
      sourceUrl: "https://www.educacao.sp.gov.br/noticias/novotec-expresso-100-mil-vagas",
      date: "2024-06-15",
      description: "O programa Novotec Expresso concluiu a oferta de 105 mil vagas em cursos técnicos gratuitos em 2023-2024, superando a meta anunciada.",
    },
  ]);

  // Tarcísio - UTI SUS (concluida)
  await db.insert(evidenceTable).values([
    {
      id: "tarcisio-p5-e1",
      promiseId: tarcisioPromises[4].id,
      title: "Expansão de UTIs na Rede SUS-SP",
      sourceUrl: "https://www.saude.sp.gov.br/ses/perfil/gestor/homepage/noticias/2024/expansao-uti",
      date: "2024-03-10",
      description: "A Secretaria de Saúde do Estado de São Paulo anunciou a habilitação de 2.100 novos leitos de UTI no SUS até março de 2024.",
    },
  ]);

  // ---- TIMELINE EVENTS ----
  // Lula - Salário Mínimo
  await db.insert(timelineTable).values([
    {
      id: "lula-p4-t1",
      promiseId: lulaPromises[3].id,
      year: 2023,
      month: 1,
      description: "Lula assina decreto fixando salário mínimo em R$1.302 (reajuste acima da inflação).",
      eventType: "marco",
    },
    {
      id: "lula-p4-t2",
      promiseId: lulaPromises[3].id,
      year: 2023,
      month: 5,
      description: "Novo reajuste eleva o salário mínimo para R$1.320, com ganho real de 1,26%.",
      eventType: "progresso",
    },
    {
      id: "lula-p4-t3",
      promiseId: lulaPromises[3].id,
      year: 2024,
      month: 1,
      description: "Salário mínimo chega a R$1.412, mantendo crescimento real pelo segundo ano consecutivo.",
      eventType: "conclusao",
    },
  ]);

  // Lula - Bolsa Família
  await db.insert(timelineTable).values([
    {
      id: "lula-p10-t1",
      promiseId: lulaPromises[9].id,
      year: 2023,
      month: 3,
      description: "Relançamento oficial do Bolsa Família com R$600 mínimos por família.",
      eventType: "marco",
    },
    {
      id: "lula-p10-t2",
      promiseId: lulaPromises[9].id,
      year: 2023,
      month: 6,
      description: "21,8 milhões de famílias já recebem o benefício, superando a meta original.",
      eventType: "conclusao",
    },
  ]);

  // Lula - MCMV
  await db.insert(timelineTable).values([
    {
      id: "lula-p1-t1",
      promiseId: lulaPromises[0].id,
      year: 2023,
      month: 7,
      description: "Relançamento do Minha Casa Minha Vida com novas faixas de renda e subsídios.",
      eventType: "marco",
    },
    {
      id: "lula-p1-t2",
      promiseId: lulaPromises[0].id,
      year: 2024,
      month: 3,
      description: "800 mil unidades contratadas — 40% da meta de 2 milhões alcançada.",
      eventType: "progresso",
    },
    {
      id: "lula-p1-t3",
      promiseId: lulaPromises[0].id,
      year: 2025,
      month: 1,
      description: "Governo anuncia liberação de R$40 bilhões adicionais para garantir ritmo de obras.",
      eventType: "progresso",
    },
  ]);

  // Marina - Monitoramento Amazônia
  await db.insert(timelineTable).values([
    {
      id: "marina-p4-t1",
      promiseId: marinaPromises[3].id,
      year: 2023,
      month: 3,
      description: "Marina Silva determina expansão do DETER para cobertura integral em tempo quase real.",
      eventType: "marco",
    },
    {
      id: "marina-p4-t2",
      promiseId: marinaPromises[3].id,
      year: 2023,
      month: 11,
      description: "INPE confirma: 100% da Amazônia sob monitoramento. Dados disponíveis publicamente.",
      eventType: "conclusao",
    },
  ]);

  // Tarcísio - Novotec
  await db.insert(timelineTable).values([
    {
      id: "tarcisio-p6-t1",
      promiseId: tarcisioPromises[5].id,
      year: 2023,
      month: 3,
      description: "Programa Novotec Expresso ampliado com 300 cursos em 400 municípios paulistas.",
      eventType: "marco",
    },
    {
      id: "tarcisio-p6-t2",
      promiseId: tarcisioPromises[5].id,
      year: 2024,
      month: 6,
      description: "Meta superada: 105 mil jovens formados em cursos técnicos gratuitos.",
      eventType: "conclusao",
    },
  ]);

  console.log("Seed completed successfully!");
  process.exit(0);
}

seed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
