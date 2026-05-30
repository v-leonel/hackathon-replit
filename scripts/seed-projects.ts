import { db } from "../lib/db/src/index.js";
import { projectsTable } from "../lib/db/src/schema/index.js";
import type { InsertProject } from "../lib/db/src/schema/index.js";

async function seedProjects() {
  console.log("Seeding projects...");

  await db.delete(projectsTable);

  const projects: InsertProject[] = [
    // ---- ANA RIBEIRO (1) - Prefeita ----
    {
      id: "1-pr1",
      politicianId: "1",
      title: "Construção de 3 novas Unidades Básicas de Saúde",
      description:
        "Obra de implantação de três UBS em bairros periféricos, ampliando o acesso à atenção primária e reduzindo o tempo de espera por consultas.",
      category: "saude",
      type: "obra",
      status: "em_andamento",
      year: 2024,
    },
    {
      id: "1-pr2",
      politicianId: "1",
      title: "Programa Creche para Todos",
      description:
        "Iniciativa para abrir 10 creches em período integral nos bairros com maior demanda, garantindo vagas para crianças de 0 a 3 anos.",
      category: "educacao",
      type: "iniciativa",
      status: "em_andamento",
      year: 2024,
    },
    {
      id: "1-pr3",
      politicianId: "1",
      title: "Lei de Incentivo à Mobilidade Ativa",
      description:
        "Projeto de lei que cria fundo municipal para construção e manutenção de ciclovias e calçadas acessíveis em toda a cidade.",
      category: "mobilidade",
      type: "lei",
      status: "proposto",
      year: 2025,
    },
    {
      id: "1-pr4",
      politicianId: "1",
      title: "Regularização Fundiária Cidadã",
      description:
        "Iniciativa de regularização da situação fundiária de 20 comunidades, com emissão de títulos de propriedade às famílias residentes.",
      category: "habitacao",
      type: "iniciativa",
      status: "em_andamento",
      year: 2023,
    },
    {
      id: "1-pr5",
      politicianId: "1",
      title: "Rede Municipal de Videomonitoramento",
      description:
        "Obra de instalação de 1.000 câmeras integradas à central de segurança, com leitura de placas e cobertura das principais vias.",
      category: "seguranca",
      type: "obra",
      status: "concluido",
      year: 2023,
    },
    {
      id: "1-pr6",
      politicianId: "1",
      title: "Reforma das Escolas Históricas",
      description:
        "Obra de reforma estrutural de todas as escolas municipais com mais de 20 anos de uso, incluindo acessibilidade e climatização.",
      category: "educacao",
      type: "obra",
      status: "em_andamento",
      year: 2025,
    },

    // ---- CARLOS MENDES (2) - Governador ----
    {
      id: "2-pr1",
      politicianId: "2",
      title: "Corredor de BRT Metropolitano",
      description:
        "Obra de implantação de três corredores exclusivos de ônibus (BRT) ligando a capital às cidades da região metropolitana.",
      category: "mobilidade",
      type: "obra",
      status: "em_andamento",
      year: 2024,
    },
    {
      id: "2-pr2",
      politicianId: "2",
      title: "Lei do Ensino em Tempo Integral",
      description:
        "Projeto de lei que estabelece a expansão do ensino em tempo integral para metade da rede estadual até o fim do mandato.",
      category: "educacao",
      type: "lei",
      status: "proposto",
      year: 2025,
    },
    {
      id: "2-pr3",
      politicianId: "2",
      title: "Mutirão de Cirurgias Eletivas",
      description:
        "Iniciativa estadual para zerar a fila de cirurgias eletivas represadas, com contratação de equipes e uso de hospitais conveniados.",
      category: "saude",
      type: "iniciativa",
      status: "em_andamento",
      year: 2024,
    },
    {
      id: "2-pr4",
      politicianId: "2",
      title: "Urbanização de Áreas de Ocupação",
      description:
        "Obra de urbanização completa de 10 áreas de ocupação, com saneamento, pavimentação e infraestrutura urbana.",
      category: "habitacao",
      type: "obra",
      status: "proposto",
      year: 2025,
    },
    {
      id: "2-pr5",
      politicianId: "2",
      title: "Iluminação Pública Inteligente",
      description:
        "Obra de substituição da iluminação por LED em todas as vias estaduais, melhorando a sensação de segurança e a eficiência energética.",
      category: "seguranca",
      type: "obra",
      status: "concluido",
      year: 2023,
    },
    {
      id: "2-pr6",
      politicianId: "2",
      title: "Programa Frota Limpa",
      description:
        "Iniciativa de renovação da frota de transporte público com 200 ônibus elétricos de baixa emissão de poluentes.",
      category: "mobilidade",
      type: "iniciativa",
      status: "em_andamento",
      year: 2024,
    },

    // ---- JULIANA CASTRO (3) - Senadora ----
    {
      id: "3-pr1",
      politicianId: "3",
      title: "PL do Concurso Nacional de Professores",
      description:
        "Projeto de lei que cria diretrizes para a contratação de novos professores por meio de concurso público em todos os entes federativos.",
      category: "educacao",
      type: "lei",
      status: "proposto",
      year: 2025,
    },
    {
      id: "3-pr2",
      politicianId: "3",
      title: "PL do Subsídio de Aluguel Social",
      description:
        "Projeto de lei que institui programa nacional de subsídio de aluguel social para famílias em situação de vulnerabilidade habitacional.",
      category: "habitacao",
      type: "lei",
      status: "em_andamento",
      year: 2024,
    },
    {
      id: "3-pr3",
      politicianId: "3",
      title: "Lei de Reforço à Atenção Primária",
      description:
        "Projeto de lei que amplia o financiamento federal para contratação de médicos na atenção primária, priorizando regiões carentes.",
      category: "saude",
      type: "lei",
      status: "concluido",
      year: 2023,
    },
    {
      id: "3-pr4",
      politicianId: "3",
      title: "Frente Parlamentar do Transporte Urbano",
      description:
        "Iniciativa de articulação política para destinar recursos federais à implantação de corredores de ônibus (BRT) nas capitais.",
      category: "mobilidade",
      type: "iniciativa",
      status: "em_andamento",
      year: 2024,
    },
    {
      id: "3-pr5",
      politicianId: "3",
      title: "PL das Bases Comunitárias de Segurança",
      description:
        "Projeto de lei que cria linha de financiamento para implantação de bases comunitárias de segurança em municípios de médio porte.",
      category: "seguranca",
      type: "lei",
      status: "proposto",
      year: 2025,
    },
    {
      id: "3-pr6",
      politicianId: "3",
      title: "Programa Escola Conectada",
      description:
        "Iniciativa para ampliar o ensino em tempo integral e equipar escolas públicas com laboratórios e internet de alta velocidade.",
      category: "educacao",
      type: "iniciativa",
      status: "em_andamento",
      year: 2024,
    },

    // ---- ROBERTO ALMEIDA (4) - Deputado Federal ----
    {
      id: "4-pr1",
      politicianId: "4",
      title: "PL dos Laboratórios de Informática nas Escolas",
      description:
        "Projeto de lei que cria fundo para implantação de laboratórios de informática em 100 escolas públicas por estado.",
      category: "educacao",
      type: "lei",
      status: "em_andamento",
      year: 2024,
    },
    {
      id: "4-pr2",
      politicianId: "4",
      title: "PL do Hospital Regional de Média Complexidade",
      description:
        "Projeto de lei que prevê repasses para construção de hospitais regionais de média complexidade em regiões desassistidas.",
      category: "saude",
      type: "lei",
      status: "proposto",
      year: 2025,
    },
    {
      id: "4-pr3",
      politicianId: "4",
      title: "PL da Reforma Habitacional",
      description:
        "Projeto de lei que destina recursos para reforma de 1.500 unidades habitacionais degradadas em áreas de risco.",
      category: "habitacao",
      type: "lei",
      status: "em_andamento",
      year: 2024,
    },
    {
      id: "4-pr4",
      politicianId: "4",
      title: "Bilhete Único Nacional",
      description:
        "Iniciativa para criar marco legal do bilhete único integrado entre ônibus e metrô, reduzindo o custo do transporte para o trabalhador.",
      category: "mobilidade",
      type: "iniciativa",
      status: "proposto",
      year: 2025,
    },
    {
      id: "4-pr5",
      politicianId: "4",
      title: "PL de Combate ao Roubo a Transeunte",
      description:
        "Projeto de lei que cria programa nacional de prevenção e fortalece o policiamento comunitário para reduzir roubos em vias públicas.",
      category: "seguranca",
      type: "lei",
      status: "concluido",
      year: 2023,
    },
    {
      id: "4-pr6",
      politicianId: "4",
      title: "Frente Parlamentar da Educação Integral",
      description:
        "Iniciativa de mobilização para ampliar o ensino em tempo integral em metade da rede pública por meio de emendas ao orçamento.",
      category: "educacao",
      type: "iniciativa",
      status: "em_andamento",
      year: 2024,
    },
  ];

  await db.insert(projectsTable).values(projects);

  console.log(`Inserted ${projects.length} projects.`);
  process.exit(0);
}

seedProjects().catch((err) => {
  console.error(err);
  process.exit(1);
});
