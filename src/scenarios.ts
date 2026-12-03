import type {Scenario,Choice} from './types';
const c=(text:string,effect:Choice['effect'],feedback:string):Choice=>({text,effect,feedback});
const fogo='https://mapbiomas.org/blog/2025/06/24/area-queimada-no-brasil-em-2024-supera-media-historica-em-62/';
export const scenarios:Scenario[]=[
{id:'df',title:'O céu de Brasília desapareceu',region:'Centro-Oeste • DF',biome:'Cerrado',theme:'Queimadas e poluição do ar',fact:'Em 2024 o Cerrado teve aproximadamente 10,6 milhões de hectares queimados (MapBiomas, RAF 2024). A NASA documentou fumaça sobre a América do Sul em setembro de 2024.',source:fogo,image:'df',narrative:'Você chega à escola e sente o ar pesado. Uma colega com asma pede ajuda. A comunidade tem verba para apenas uma ação imediata. O que vocês priorizam?',role:'Lia, estudante e representante comunitária',theory:'Beck (2011)',concept:'Distribuição desigual dos riscos: nem todos conseguem se proteger da fumaça.',event:'O vento mudou e a fumaça alcançou outro bairro.',choices:[c('Suspender atividades externas e oferecer transporte e espaços protegidos',{saude:16,justica:9,recursos:-15,confianca:4},'As crianças ficam mais protegidas, mas o orçamento de outras ações diminui.'),c('Manter aulas e investir em brigadas e prevenção',{ambiente:15,saude:-9,recursos:-12},'A prevenção ajuda o território, mas pessoas sensíveis continuam expostas agora.'),c('Solicitar monitoramento e distribuir proteção prioritariamente a quem mais precisa',{saude:9,justica:12,confianca:8,recursos:-10},'O atendimento melhora, embora ainda exista exposição e incerteza.') ]},
{id:'amazonia',title:'Floresta em disputa',region:'Norte • AM/PA',biome:'Amazônia',theme:'Desmatamento',fact:'Imagens MODIS de 4/8/2024 registraram fumaça de incêndios nos estados do Amazonas e Pará (NASA).',source:'https://science.nasa.gov/earth/earth-observatory/fires-rage-along-brazils-deforestation-frontier-153175/',image:'amazonia',narrative:'Sua comunidade depende do rio e da floresta. Um projeto promete empregos, mas ameaça áreas de coleta e moradia. Vocês têm de decidir antes da próxima estação.',role:'Iara, agente comunitária',theory:'Latour (2009)',concept:'Floresta, tecnologia, economia e sociedade formam redes inseparáveis.',event:'Um novo levantamento revela uma nascente na área do projeto.',choices:[c('Negociar atividade econômica em área já alterada com fiscalização',{ambiente:9,justica:8,recursos:-8,confianca:5},'O acordo reduz danos, mas exige fiscalização contínua.'),c('Suspender o projeto até consulta e avaliação ambiental',{ambiente:16,justica:10,recursos:-18},'A floresta ganha proteção, mas empregos prometidos são adiados.'),c('Autorizar expansão com compensação financeira',{recursos:18,ambiente:-20,justica:-12,confianca:-6},'A receita sobe enquanto comunidades perdem acesso e o dano ambiental se acumula.')]},
{id:'pantanal',title:'Entre o fogo e a água',region:'Centro-Oeste • MS/MT',biome:'Pantanal',theme:'Incêndios e biodiversidade',fact:'A NASA documentou incêndios precoces no Pantanal em junho de 2024, com imagens Landsat e MODIS.',source:'https://science.nasa.gov/earth/earth-observatory/early-fires-in-brazils-pantanal-152925/',image:'pantanal',narrative:'Você trabalha com uma equipe de resgate da fauna. As estradas estão interrompidas e moradores pedem ajuda. Há poucos recursos para atender a todos.',role:'Rui, brigadista comunitário',theory:'Morin (2015)',concept:'Interdependência entre água, fogo, biodiversidade, trabalho e saúde.',event:'Uma estrada de acesso ficou temporariamente bloqueada.',choices:[c('Priorizar evacuação e coordenar resgate com brigadas treinadas',{saude:16,justica:8,ambiente:4,recursos:-17},'Pessoas ficam mais seguras, mas parte da fauna continua ameaçada.'),c('Reforçar prevenção e proteção de áreas críticas com equipes habilitadas',{ambiente:18,saude:-5,recursos:-14},'Há proteção ecológica, mas a resposta humana imediata fica limitada.'),c('Distribuir recursos entre abrigos e equipes locais',{saude:9,ambiente:8,justica:9,recursos:-14},'A cobertura aumenta, porém nenhum atendimento é completo.')]},
{id:'pampa',title:'A cidade depois da enchente',region:'Sul • RS',biome:'Pampa / transição urbana',theme:'Enchentes e adaptação',fact:'Imagens Landsat de maio de 2024 mostram áreas inundadas em Porto Alegre (NASA).',source:'https://science.nasa.gov/earth/earth-observatory/floods-engulf-porto-alegre-152795/',image:'pampa',narrative:'A água invadiu ruas próximas da sua casa. Uma família perdeu tudo; outra teme abandonar o bairro. Você participa da decisão sobre reconstrução.',role:'Alex, morador e voluntário',theory:'Jasanoff (2003)',concept:'Tecnologias da humildade: perguntar quem fica vulnerável, quem participa e o que ainda não sabemos.',event:'A previsão de chuva foi atualizada e uma nova área pode inundar.',choices:[c('Criar abrigos e reconstruir com consulta e mapas de risco',{saude:14,justica:14,confianca:9,recursos:-20},'A proteção melhora, mas a recuperação é lenta e cara.'),c('Reconstruir rapidamente as casas no mesmo local',{recursos:8,confianca:3,saude:-10,ambiente:-6},'A rotina retorna cedo, porém a vulnerabilidade permanece.'),c('Oferecer reassentamento voluntário com apoio de renda',{saude:13,justica:8,recursos:-18,confianca:4},'O risco diminui, mas vínculos comunitários podem ser afetados.')]},
{id:'caatinga',title:'A última reserva',region:'Nordeste • semiárido',biome:'Caatinga',theme:'Seca e acesso à água',fact:'O Monitor de Secas acompanha a intensidade da seca no Brasil. Consulte o mapa histórico e diferencie observação de previsão.',source:'https://monitordesecas.ana.gov.br/',narrative:'A cisterna da sua escola está quase vazia. Agricultores e famílias dependem da mesma reserva. O calor aumenta e o abastecimento é incerto.',role:'Nina, agricultora familiar',theory:'Douglas e Wildavsky (2012)',concept:'Grupos sociais priorizam riscos de formas diferentes, conforme experiências e valores.',event:'A chuva prevista não chegou e o reservatório baixou.',choices:[c('Garantir água potável e negociar cotas transparentes',{saude:14,justica:15,recursos:-12,confianca:8},'A prioridade sanitária melhora, mas a produção sofre.'),c('Priorizar produção agrícola e empregos',{recursos:14,saude:-12,justica:-10},'A renda cresce, mas algumas famílias ficam desabastecidas.'),c('Investir em captação, reuso seguro e distribuição emergencial',{ambiente:12,saude:9,recursos:-20,confianca:6},'A resiliência aumenta, mas a solução custa e leva tempo.')]},
{id:'atlantica',title:'O rio que passa pela escola',region:'Sudeste • área urbana',biome:'Mata Atlântica',theme:'Poluição e saneamento',fact:'O Atlas Esgotos da ANA apresenta informações sobre tratamento de esgoto e impactos nos corpos hídricos.',source:'https://www.ana.gov.br/atlasesgotos/',narrative:'Você mora perto de um rio que recebe esgoto. Há odor e moradores relatam doenças. A prefeitura só pode financiar parte do saneamento neste ano.',role:'Davi, representante de bairro',theory:'Giddens (1991)',concept:'Confiança em sistemas peritos depende de transparência, competência e relações institucionais.',event:'Um teste de água apontou contaminação em outro trecho.',choices:[c('Priorizar rede e tratamento em áreas mais vulneráveis',{saude:16,justica:13,ambiente:10,recursos:-20},'Danos diminuem nas áreas prioritárias, outras aguardam.'),c('Investir apenas em limpeza visual da margem',{recursos:-4,confianca:2,saude:-10,ambiente:-7},'A aparência melhora, mas a contaminação não é resolvida.'),c('Combinar monitoramento público, tratamento por etapas e fiscalização',{saude:9,ambiente:12,confianca:12,recursos:-14},'A informação melhora a decisão, mas a obra permanece incompleta.')]},
{id:'nuclear',title:'Conselho em tempos de tensão',region:'Global • repercussões no Brasil',biome:'Todos os biomas',theme:'Risco nuclear e segurança humana',fact:'O Tratado sobre a Proibição de Armas Nucleares foi adotado em 2017; a ONU mantém informações sobre desarmamento.',source:'https://disarmament.unoda.org/wmd/nuclear/tpnw/',narrative:'Em um cenário de crise de tensão internacional, sua cidade enfrenta boatos e insegurança. Você integra um conselho civil que deve proteger a população e evitar escalada.',role:'Sam, mediador civil',theory:'Joffe (2003)',concept:'Representações sociais influenciam a interpretação e a circulação das ameaças.',event:'Uma notícia não confirmada circulou nas redes e gerou pânico.',choices:[c('Apoiar diálogo diplomático e comunicação pública verificada',{saude:10,confianca:15,justica:7,recursos:-8},'O pânico diminui, mas a ameaça internacional não desaparece.'),c('Direcionar recursos para atendimento civil e continuidade de serviços',{saude:15,justica:10,recursos:-18},'O apoio melhora, com custo para outros serviços.'),c('Adiar decisões até que todos os fatos sejam confirmados',{recursos:5,saude:-10,confianca:-12},'A espera evita precipitação, mas deixa vulnerabilidades sem resposta.')]}
];
scenarios.push(...[
  {
    "id": "prevfogo",
    "title": "A comunidade entre as chamas",
    "region": "Norte • Pará",
    "biome": "Amazônia",
    "theme": "Prevfogo, incêndios e saúde",
    "fact": "Balanço do Ibama: 221 incêndios extintos no Pará até 17/11/2026; 652 profissionais mobilizados.",
    "source": "https://www.gov.br/ibama/pt-br/assuntos/notas/2026/nota-de-atualizacao-dos-combates-aos-incendios-florestais-no-para-2014-combate-ate-17-11-26-e-fiscalizacao-ate-18-11-26/",
    "image": "prevfogo",
    "narrative": "Sua comunidade enfrenta fumaça e ameaça do fogo. Vocês devem financiar apoio às equipes profissionais e proteger famílias.",
    "role": "Conselho socioambiental e representantes comunitários",
    "theory": "Beck (2011); Jasanoff (2003); Morin (2015)",
    "concept": "Distribuição desigual dos riscos, participação e interdependência entre saúde, ambiente e instituições.",
    "event": "A fumaça alcança outra comunidade.",
    "choices": [
      {
        "text": "Apoiar brigadas habilitadas e monitoramento",
        "effect": {
          "ambiente": 18,
          "saude": 8,
          "confianca": 5,
          "recursos": -16
        },
        "feedback": "A prevenção e a resposta ambiental melhoram."
      },
      {
        "text": "Priorizar saúde e abrigos",
        "effect": {
          "saude": 18,
          "justica": 12,
          "confianca": 7,
          "recursos": -18
        },
        "feedback": "Famílias vulneráveis recebem apoio; a prevenção exige recursos adicionais."
      },
      {
        "text": "Integrar prevenção, brigadas e assistência",
        "effect": {
          "ambiente": 13,
          "saude": 12,
          "justica": 10,
          "confianca": 10,
          "recursos": -22
        },
        "feedback": "Resposta integrada, porém mais custosa."
      }
    ]
  },
  {
    "id": "dragas",
    "title": "O rio sob pressão",
    "region": "Norte • Amazonas",
    "biome": "Amazônia",
    "theme": "Garimpo ilegal, dragas e água",
    "fact": "A PF informou que a operação integrada com o Ibama em setembro de 2026 inutilizou 22 dragas e cinco embarcações de apoio.",
    "source": "https://www.gov.br/pf/pt-br/assuntos/noticias/2026/09/pf-e-ibama-combatem-garimpo-ilegal-e-destroem-22-dragas-no-amazonas",
    "image": "dragas",
    "narrative": "Moradores dependem do rio para alimentação. Vocês devem apoiar fiscalização pelas autoridades, saúde e recuperação ambiental.",
    "role": "Conselho socioambiental e representantes comunitários",
    "theory": "Beck (2011); Jasanoff (2003); Morin (2015)",
    "concept": "Distribuição desigual dos riscos, participação e interdependência entre saúde, ambiente e instituições.",
    "event": "A comunidade pede monitoramento adicional da água.",
    "choices": [
      {
        "text": "Apoiar fiscalização institucional e recuperação",
        "effect": {
          "ambiente": 20,
          "justica": 8,
          "confianca": 5,
          "recursos": -20
        },
        "feedback": "A pressão ambiental diminui no modelo; a recuperação exige continuidade."
      },
      {
        "text": "Financiar exames e monitoramento de água e alimentos",
        "effect": {
          "saude": 19,
          "confianca": 8,
          "recursos": -16
        },
        "feedback": "A informação e o atendimento melhoram, mas a fonte do dano exige ação institucional."
      },
      {
        "text": "Integrar fiscalização, participação e alternativas de renda",
        "effect": {
          "ambiente": 12,
          "saude": 9,
          "justica": 16,
          "confianca": 10,
          "recursos": -23
        },
        "feedback": "A resposta enfrenta dimensões sociais e ambientais."
      }
    ]
  },
  {
    "id": "pistas",
    "title": "Territórios que precisam de proteção",
    "region": "Norte • Roraima",
    "biome": "Amazônia",
    "theme": "Pistas clandestinas e direitos indígenas",
    "fact": "Segundo a Casa Civil (04/11/2026), de julho a outubro foram inutilizadas 15 pistas clandestinas e retiradas de circulação 10 aeronaves ligadas ao garimpo ilegal.",
    "source": "https://www.gov.br/casacivil/pt-br/assuntos/noticias/2026/novembro/governo-federal-retira-de-circulacao-10-aeronaves-e-inutiliza-15-pistas-clandestinas-em-operacoes-contra-o-garimpo-na-terra-yanomami/",
    "image": "pistas",
    "narrative": "O conselho precisa apoiar a proteção territorial e respeitar as decisões e direitos das comunidades indígenas. A fiscalização cabe às autoridades.",
    "role": "Conselho socioambiental e representantes comunitários",
    "theory": "Beck (2011); Jasanoff (2003); Morin (2015)",
    "concept": "Distribuição desigual dos riscos, participação e interdependência entre saúde, ambiente e instituições.",
    "event": "Representantes comunitários solicitam consulta e assistência adicional.",
    "choices": [
      {
        "text": "Apoiar fiscalização pública e restauração ambiental",
        "effect": {
          "ambiente": 19,
          "justica": 9,
          "confianca": 6,
          "recursos": -19
        },
        "feedback": "A proteção territorial recebe apoio; a saúde também precisa de recursos."
      },
      {
        "text": "Priorizar saúde indígena e assistência",
        "effect": {
          "saude": 19,
          "justica": 13,
          "confianca": 8,
          "recursos": -17
        },
        "feedback": "O atendimento melhora, mas a restauração exige continuidade."
      },
      {
        "text": "Integrar proteção, consulta e saúde",
        "effect": {
          "ambiente": 12,
          "saude": 12,
          "justica": 15,
          "confianca": 12,
          "recursos": -24
        },
        "feedback": "A resposta integra prioridades, com custo maior."
      }
    ]
  }
] as Scenario[]);

scenarios.push(...[
  {
    "id": "pandemia",
    "title": "O hospital está no limite",
    "region": "Brasil",
    "biome": "Multibiomas",
    "theme": "Pandemia e saúde coletiva",
    "fact": "O SUS possui mecanismos de vigilância e mobilização de equipes e insumos em emergências sanitárias.",
    "source": "https://www.gov.br/saude/pt-br/composicao/svsa/resposta-a-emergencias",
    "narrative": "A escola recebe notícias de um surto respiratório. Leitos estão ocupados, famílias precisam trabalhar e a rede de saúde pede apoio.",
    "role": "Marta, profissional da atenção primária",
    "event": "Novas internações pressionam a rede; uma família do bairro solicita atendimento.",
    "theory": "Beck (2011); Morin (2015); Jasanoff (2003)",
    "concept": "A resposta depende de evidências, acesso desigual a recursos, participação e coordenação institucional.",
    "choices": [
      {
        "text": "Adequação de ventilação em espaços coletivos",
        "effect": {
          "ambiente": 14,
          "saude": 5,
          "justica": -3,
          "recursos": -14,
          "confianca": 4
        },
        "feedback": "A prevenção e a infraestrutura recebem apoio; a assistência direta permanece limitada."
      },
      {
        "text": "Reforço de equipes de saúde e prevenção",
        "effect": {
          "ambiente": -4,
          "saude": 17,
          "justica": 6,
          "recursos": -17,
          "confianca": 5
        },
        "feedback": "A assistência imediata melhora; a origem do problema ainda exige intervenção."
      },
      {
        "text": "Apoio a famílias sem renda durante afastamentos",
        "effect": {
          "ambiente": 3,
          "saude": 7,
          "justica": 16,
          "recursos": -20,
          "confianca": 9
        },
        "feedback": "A proteção alcança grupos vulneráveis, mas parte da infraestrutura continua sob pressão."
      }
    ]
  },
  {
    "id": "dengue",
    "title": "O bairro está adoecendo",
    "region": "Brasil",
    "biome": "Multibiomas",
    "theme": "Dengue e vigilância de vetores",
    "fact": "A vigilância estadual publicou alerta para prevenção e atendimento oportuno de arboviroses.",
    "source": "https://saude.rs.gov.br/obitos-por-dengue-e-chikungunya-sao-alerta-para-reforco-na-prevencao-e-tratamento-oportuno",
    "narrative": "A unidade de saúde recebe pessoas com febre. Quintais acumulam recipientes com água e moradores temem perder dias de trabalho.",
    "role": "João, agente comunitário",
    "event": "A procura por atendimento aumenta enquanto bairros sem saneamento pedem apoio.",
    "theory": "Beck (2011); Morin (2015); Jasanoff (2003)",
    "concept": "A resposta depende de evidências, acesso desigual a recursos, participação e coordenação institucional.",
    "choices": [
      {
        "text": "Mutirão profissional de controle de criadouros",
        "effect": {
          "ambiente": 14,
          "saude": 5,
          "justica": -3,
          "recursos": -14,
          "confianca": 4
        },
        "feedback": "A prevenção e a infraestrutura recebem apoio; a assistência direta permanece limitada."
      },
      {
        "text": "Ampliação da vigilância e assistência clínica",
        "effect": {
          "ambiente": -4,
          "saude": 17,
          "justica": 6,
          "recursos": -17,
          "confianca": 5
        },
        "feedback": "A assistência imediata melhora; a origem do problema ainda exige intervenção."
      },
      {
        "text": "Apoio sanitário aos bairros mais vulneráveis",
        "effect": {
          "ambiente": 3,
          "saude": 7,
          "justica": 16,
          "recursos": -20,
          "confianca": 9
        },
        "feedback": "A proteção alcança grupos vulneráveis, mas parte da infraestrutura continua sob pressão."
      }
    ]
  },
  {
    "id": "lepto",
    "title": "A água baixou, a doença chegou",
    "region": "Sul • RS",
    "biome": "Pampa e Mata Atlântica",
    "theme": "Leptospirose após enchentes",
    "fact": "O Ministério alertou sobre leptospirose, hepatite A e outras doenças associadas à calamidade de maio.",
    "source": "https://www.gov.br/aids/pt-br/assuntos/noticias/2024/junho/ministerio-da-saude-divulga-orientacoes-para-o-enfrentamento-de-doencas-infecciosas-no-rio-grande-do-sul",
    "narrative": "Famílias voltam para casas inundadas. Pessoas adoecem depois do contato com água contaminada; a unidade de saúde está sobrecarregada.",
    "role": "Helena, enfermeira",
    "event": "Chegam novos pacientes com sintomas após a enchente. Moradores sem água segura pedem ajuda.",
    "theory": "Beck (2011); Morin (2015); Jasanoff (2003)",
    "concept": "A resposta depende de evidências, acesso desigual a recursos, participação e coordenação institucional.",
    "choices": [
      {
        "text": "Saneamento e limpeza por equipes habilitadas",
        "effect": {
          "ambiente": 14,
          "saude": 5,
          "justica": -3,
          "recursos": -14,
          "confianca": 4
        },
        "feedback": "A prevenção e a infraestrutura recebem apoio; a assistência direta permanece limitada."
      },
      {
        "text": "Atendimento e vigilância epidemiológica",
        "effect": {
          "ambiente": -4,
          "saude": 17,
          "justica": 6,
          "recursos": -17,
          "confianca": 5
        },
        "feedback": "A assistência imediata melhora; a origem do problema ainda exige intervenção."
      },
      {
        "text": "Água potável e proteção a famílias desalojadas",
        "effect": {
          "ambiente": 3,
          "saude": 7,
          "justica": 16,
          "recursos": -20,
          "confianca": 9
        },
        "feedback": "A proteção alcança grupos vulneráveis, mas parte da infraestrutura continua sob pressão."
      }
    ]
  },
  {
    "id": "greve",
    "title": "A cidade ficou sem abastecimento",
    "region": "Brasil",
    "biome": "Multibiomas",
    "theme": "Greve de caminhoneiros e logística",
    "fact": "A paralisação de maio de 2018 afetou produção industrial e logística de distribuição.",
    "source": "https://agenciadenoticias.ibge.gov.br/agencia-noticias/2012-agencia-de-noticias/noticias/21622-greve-dos-caminhoneiros-leva-industria-a-ter-a-maior-queda-desde-2008",
    "narrative": "Os estoques de alimentos e combustível diminuem. Caminhoneiros reivindicam melhores condições; pacientes dependem de transporte e mantimentos.",
    "role": "Carlos, representante de uma cooperativa",
    "event": "A entrega de insumos hospitalares atrasa e alimentos perecíveis começam a se perder.",
    "theory": "Beck (2011); Morin (2015); Jasanoff (2003)",
    "concept": "A resposta depende de evidências, acesso desigual a recursos, participação e coordenação institucional.",
    "choices": [
      {
        "text": "Redução de perdas e logística de abastecimento local",
        "effect": {
          "ambiente": 14,
          "saude": 5,
          "justica": -3,
          "recursos": -14,
          "confianca": 4
        },
        "feedback": "A prevenção e a infraestrutura recebem apoio; a assistência direta permanece limitada."
      },
      {
        "text": "Garantia de insumos e transporte para saúde",
        "effect": {
          "ambiente": -4,
          "saude": 17,
          "justica": 6,
          "recursos": -17,
          "confianca": 5
        },
        "feedback": "A assistência imediata melhora; a origem do problema ainda exige intervenção."
      },
      {
        "text": "Mediação e distribuição equitativa de alimentos",
        "effect": {
          "ambiente": 3,
          "saude": 7,
          "justica": 16,
          "recursos": -20,
          "confianca": 9
        },
        "feedback": "A proteção alcança grupos vulneráveis, mas parte da infraestrutura continua sob pressão."
      }
    ]
  },
  {
    "id": "soja",
    "title": "As folhas começaram a morrer",
    "region": "Centro-Oeste",
    "biome": "Cerrado",
    "theme": "Ferrugem asiática da soja",
    "fact": "A ferrugem asiática está associada ao fungo Phakopsora pachyrhizi; a Embrapa pesquisa resistência genética.",
    "source": "https://www.embrapa.br/en/web/agencia-de-informacao-tecnologica/cultivos/soja/pre-producao/biotecnologia/ferrugem-asiatica-da-soja",
    "narrative": "Agricultores observam lesões e temem perder a colheita. Pequenos produtores não dispõem dos mesmos recursos das grandes propriedades.",
    "role": "Ana, produtora rural",
    "event": "A doença aparece em novas propriedades. Famílias temem perder renda e o município precisa revisar o apoio.",
    "theory": "Beck (2011); Morin (2015); Jasanoff (2003)",
    "concept": "A resposta depende de evidências, acesso desigual a recursos, participação e coordenação institucional.",
    "choices": [
      {
        "text": "Diagnóstico fitossanitário e extensão rural",
        "effect": {
          "ambiente": 14,
          "saude": 5,
          "justica": -3,
          "recursos": -14,
          "confianca": 4
        },
        "feedback": "A prevenção e a infraestrutura recebem apoio; a assistência direta permanece limitada."
      },
      {
        "text": "Proteção alimentar e assistência a famílias",
        "effect": {
          "ambiente": -4,
          "saude": 17,
          "justica": 6,
          "recursos": -17,
          "confianca": 5
        },
        "feedback": "A assistência imediata melhora; a origem do problema ainda exige intervenção."
      },
      {
        "text": "Apoio técnico e crédito a pequenos produtores",
        "effect": {
          "ambiente": 3,
          "saude": 7,
          "justica": 16,
          "recursos": -20,
          "confianca": 9
        },
        "feedback": "A proteção alcança grupos vulneráveis, mas parte da infraestrutura continua sob pressão."
      }
    ]
  },
  {
    "id": "violencia",
    "title": "As escolas ficaram silenciosas",
    "region": "Sudeste • RJ",
    "biome": "Mata Atlântica urbana",
    "theme": "Conflitos de facções e proteção civil",
    "fact": "O estudo analisa os efeitos do controle territorial armado por facções e milícias sobre escolas públicas da região metropolitana do Rio.",
    "source": "https://www.unicef.org/brazil/innocenti/brazil/relatorios/educacao-sob-cerco-2025",
    "narrative": "Aulas são interrompidas por conflitos armados. Famílias e profissionais de saúde têm dificuldade de acessar serviços. O conselho atua apenas na proteção civil.",
    "role": "Paula, diretora de escola",
    "event": "O atendimento de uma unidade de saúde foi interrompido; famílias pedem acolhimento e continuidade escolar.",
    "theory": "Beck (2011); Morin (2015); Jasanoff (2003)",
    "concept": "A resposta depende de evidências, acesso desigual a recursos, participação e coordenação institucional.",
    "choices": [
      {
        "text": "Continuidade de água, energia e serviços públicos",
        "effect": {
          "ambiente": 14,
          "saude": 5,
          "justica": -3,
          "recursos": -14,
          "confianca": 4
        },
        "feedback": "A prevenção e a infraestrutura recebem apoio; a assistência direta permanece limitada."
      },
      {
        "text": "Assistência psicossocial e atendimento civil",
        "effect": {
          "ambiente": -4,
          "saude": 17,
          "justica": 6,
          "recursos": -17,
          "confianca": 5
        },
        "feedback": "A assistência imediata melhora; a origem do problema ainda exige intervenção."
      },
      {
        "text": "Proteção social, educação e apoio às famílias",
        "effect": {
          "ambiente": 3,
          "saude": 7,
          "justica": 16,
          "recursos": -20,
          "confianca": 9
        },
        "feedback": "A proteção alcança grupos vulneráveis, mas parte da infraestrutura continua sob pressão."
      }
    ]
  },
  {
    "id": "sus",
    "title": "A farmácia pública está vazia",
    "region": "Brasil",
    "biome": "Multibiomas",
    "theme": "Desabastecimento de medicamentos no SUS",
    "fact": "A Anvisa publicou medidas temporárias para avaliar o risco de redução da oferta de medicamentos durante a pandemia.",
    "source": "https://www.gov.br/anvisa/pt-br/assuntos/noticias-anvisa/2020/resolucao-aborda-desabastecimento-de-medicamentos",
    "narrative": "Pessoas que dependem de tratamento contínuo voltam sem seus medicamentos. A equipe tem de priorizar compras e transparência sem prometer estoques inexistentes.",
    "role": "Renata, farmacêutica do SUS",
    "event": "Uma entrega prevista foi cancelada. A equipe clínica pede continuidade segura de tratamentos prioritários.",
    "theory": "Beck (2011); Morin (2015); Jasanoff (2003)",
    "concept": "A resposta depende de evidências, acesso desigual a recursos, participação e coordenação institucional.",
    "choices": [
      {
        "text": "Armazenamento e logística de insumos",
        "effect": {
          "ambiente": 14,
          "saude": 5,
          "justica": -3,
          "recursos": -14,
          "confianca": 4
        },
        "feedback": "A prevenção e a infraestrutura recebem apoio; a assistência direta permanece limitada."
      },
      {
        "text": "Compras regulares e continuidade assistencial",
        "effect": {
          "ambiente": -4,
          "saude": 17,
          "justica": 6,
          "recursos": -17,
          "confianca": 5
        },
        "feedback": "A assistência imediata melhora; a origem do problema ainda exige intervenção."
      },
      {
        "text": "Transparência e apoio ao acesso dos pacientes",
        "effect": {
          "ambiente": 3,
          "saude": 7,
          "justica": 16,
          "recursos": -20,
          "confianca": 9
        },
        "feedback": "A proteção alcança grupos vulneráveis, mas parte da infraestrutura continua sob pressão."
      }
    ]
  },
  {
    "id": "hospital",
    "title": "O hospital foi inundado",
    "region": "Sul • RS",
    "biome": "Pampa e Mata Atlântica",
    "theme": "Alagamento hospitalar e continuidade do SUS",
    "fact": "O IBGE documenta impactos das enchentes de 2024 sobre a saúde e a vida das pessoas.",
    "source": "https://www.ibge.gov.br/estatisticas/multidominio/meio-ambiente/47278-pesquisa-especial-sobre-as-enchentes-de-2024-no-rio-grande-do-sul.html",
    "narrative": "O hospital do território perde energia e parte da capacidade de atendimento. Profissionais precisam organizar transferências assistidas e garantir cuidado aos pacientes.",
    "role": "Lúcia, coordenadora hospitalar",
    "event": "Novas chuvas comprometem o abastecimento; pacientes aguardam transferência por equipes habilitadas.",
    "theory": "Beck (2011); Morin (2015); Jasanoff (2003)",
    "concept": "A resposta depende de evidências, acesso desigual a recursos, participação e coordenação institucional.",
    "choices": [
      {
        "text": "Recuperação de energia e infraestrutura hospitalar",
        "effect": {
          "ambiente": 14,
          "saude": 5,
          "justica": -3,
          "recursos": -14,
          "confianca": 4
        },
        "feedback": "A prevenção e a infraestrutura recebem apoio; a assistência direta permanece limitada."
      },
      {
        "text": "Transporte sanitário e leitos de retaguarda",
        "effect": {
          "ambiente": -4,
          "saude": 17,
          "justica": 6,
          "recursos": -17,
          "confianca": 5
        },
        "feedback": "A assistência imediata melhora; a origem do problema ainda exige intervenção."
      },
      {
        "text": "Acolhimento e acesso a serviços para famílias",
        "effect": {
          "ambiente": 3,
          "saude": 7,
          "justica": 16,
          "recursos": -20,
          "confianca": 9
        },
        "feedback": "A proteção alcança grupos vulneráveis, mas parte da infraestrutura continua sob pressão."
      }
    ]
  },
  {
    "id": "sarampo",
    "title": "Uma escola recebe um alerta",
    "region": "Norte • Amazonas",
    "biome": "Amazônia urbana",
    "theme": "Sarampo e cobertura vacinal",
    "fact": "O Ministério intensificou vigilância no Amazonas após casos importados em Tabatinga.",
    "source": "https://www.gov.br/saude/pt-br/assuntos/noticias/2026/setembro/atualizacao-de-casos-de-sarampo-no-brasil",
    "narrative": "Uma escola recebe orientação da vigilância. Famílias têm dúvidas sobre vacinação e algumas pessoas enfrentam dificuldades para chegar à unidade de saúde.",
    "role": "Beatriz, agente de saúde",
    "event": "A investigação identifica novas pessoas que precisam de orientação e acesso aos serviços.",
    "theory": "Beck (2011); Morin (2015); Jasanoff (2003)",
    "concept": "A resposta depende de evidências, acesso desigual a recursos, participação e coordenação institucional.",
    "choices": [
      {
        "text": "Melhoria de ventilação e infraestrutura de atendimento",
        "effect": {
          "ambiente": 14,
          "saude": 5,
          "justica": -3,
          "recursos": -14,
          "confianca": 4
        },
        "feedback": "A prevenção e a infraestrutura recebem apoio; a assistência direta permanece limitada."
      },
      {
        "text": "Ações de vacinação e vigilância por equipes de saúde",
        "effect": {
          "ambiente": -4,
          "saude": 17,
          "justica": 6,
          "recursos": -17,
          "confianca": 5
        },
        "feedback": "A assistência imediata melhora; a origem do problema ainda exige intervenção."
      },
      {
        "text": "Comunicação e transporte para grupos com menor acesso",
        "effect": {
          "ambiente": 3,
          "saude": 7,
          "justica": 16,
          "recursos": -20,
          "confianca": 9
        },
        "feedback": "A proteção alcança grupos vulneráveis, mas parte da infraestrutura continua sob pressão."
      }
    ]
  },
  {
    "id": "aviaria",
    "title": "A granja recebeu uma interdição",
    "region": "Sul • RS",
    "biome": "Mata Atlântica e Pampa",
    "theme": "Influenza aviária e saúde única",
    "fact": "A confirmação de um foco em Montenegro motivou restrições comerciais temporárias.",
    "source": "https://www.gov.br/agricultura/pt-br/assuntos/noticias/2025/atualizacao-sobre-a-suspensao-de-exportacoes-em-razao-da-gripe-aviaria/",
    "narrative": "Aves adoecem e a autoridade veterinária assume o controle sanitário. Trabalhadores temem perder renda e a comunidade exige informação.",
    "role": "Rafael, médico-veterinário",
    "event": "A vigilância solicita reforço e produtores afetados pedem apoio. Aves morreram e a renda de famílias está ameaçada.",
    "theory": "Beck (2011); Morin (2015); Jasanoff (2003)",
    "concept": "A resposta depende de evidências, acesso desigual a recursos, participação e coordenação institucional.",
    "choices": [
      {
        "text": "Vigilância veterinária e proteção ambiental",
        "effect": {
          "ambiente": 14,
          "saude": 5,
          "justica": -3,
          "recursos": -14,
          "confianca": 4
        },
        "feedback": "A prevenção e a infraestrutura recebem apoio; a assistência direta permanece limitada."
      },
      {
        "text": "Proteção de trabalhadores e vigilância de saúde",
        "effect": {
          "ambiente": -4,
          "saude": 17,
          "justica": 6,
          "recursos": -17,
          "confianca": 5
        },
        "feedback": "A assistência imediata melhora; a origem do problema ainda exige intervenção."
      },
      {
        "text": "Apoio econômico e informação aos produtores",
        "effect": {
          "ambiente": 3,
          "saude": 7,
          "justica": 16,
          "recursos": -20,
          "confianca": 9
        },
        "feedback": "A proteção alcança grupos vulneráveis, mas parte da infraestrutura continua sob pressão."
      }
    ]
  },
  {
    "id": "botos",
    "title": "O lago está perdendo vida",
    "region": "Norte • Amazonas",
    "biome": "Amazônia",
    "theme": "Mortandade de botos e aquecimento hídrico",
    "fact": "O Instituto estimou redução de cerca de 15% da população de botos do Lago Tefé após a mortandade de 2023.",
    "source": "https://mamiraua.org.br/noticias/captura-botos/",
    "narrative": "Moradores observam animais mortos no lago. Pesquisadores precisam de apoio para monitorar temperatura, qualidade da água e animais sobreviventes.",
    "role": "Iara, pesquisadora de fauna",
    "event": "O lago continua aquecendo. A equipe científica confirma novas perdas de fauna e pede recursos de monitoramento.",
    "theory": "Beck (2011); Morin (2015); Jasanoff (2003)",
    "concept": "A resposta depende de evidências, acesso desigual a recursos, participação e coordenação institucional.",
    "choices": [
      {
        "text": "Monitoramento do lago e proteção da fauna",
        "effect": {
          "ambiente": 14,
          "saude": 5,
          "justica": -3,
          "recursos": -14,
          "confianca": 4
        },
        "feedback": "A prevenção e a infraestrutura recebem apoio; a assistência direta permanece limitada."
      },
      {
        "text": "Apoio veterinário e pesquisa de qualidade hídrica",
        "effect": {
          "ambiente": -4,
          "saude": 17,
          "justica": 6,
          "recursos": -17,
          "confianca": 5
        },
        "feedback": "A assistência imediata melhora; a origem do problema ainda exige intervenção."
      },
      {
        "text": "Assistência às comunidades que dependem do lago",
        "effect": {
          "ambiente": 3,
          "saude": 7,
          "justica": 16,
          "recursos": -20,
          "confianca": 9
        },
        "feedback": "A proteção alcança grupos vulneráveis, mas parte da infraestrutura continua sob pressão."
      }
    ]
  },
  {
    "id": "desmata",
    "title": "A floresta virou uma clareira",
    "region": "Norte",
    "biome": "Amazônia",
    "theme": "Desmatamento e fragmentação de habitats",
    "fact": "O PRODES consolidou 5.731 km² de desmatamento na Amazônia Legal no período de referência de 2025.",
    "source": "https://www.gov.br/inpe/pt-br/assuntos/ultimas-noticias/sistema-do-inpe-aponta-5-731-km2-de-desmatamento-na-amazonia-em-2025",
    "narrative": "Uma comunidade observa a perda de vegetação e habitats. Há propostas de emprego, mas também risco ao abastecimento e à fauna.",
    "role": "Davi, técnico de monitoramento",
    "event": "Novas áreas de vegetação foram suprimidas; a perda de habitat pressiona a biodiversidade e famílias tradicionais.",
    "theory": "Beck (2011); Morin (2015); Jasanoff (2003)",
    "concept": "A resposta depende de evidências, acesso desigual a recursos, participação e coordenação institucional.",
    "choices": [
      {
        "text": "Monitoramento e recuperação de corredores ecológicos",
        "effect": {
          "ambiente": 14,
          "saude": 5,
          "justica": -3,
          "recursos": -14,
          "confianca": 4
        },
        "feedback": "A prevenção e a infraestrutura recebem apoio; a assistência direta permanece limitada."
      },
      {
        "text": "Proteção da água e apoio à fauna",
        "effect": {
          "ambiente": -4,
          "saude": 17,
          "justica": 6,
          "recursos": -17,
          "confianca": 5
        },
        "feedback": "A assistência imediata melhora; a origem do problema ainda exige intervenção."
      },
      {
        "text": "Alternativas econômicas e participação comunitária",
        "effect": {
          "ambiente": 3,
          "saude": 7,
          "justica": 16,
          "recursos": -20,
          "confianca": 9
        },
        "feedback": "A proteção alcança grupos vulneráveis, mas parte da infraestrutura continua sob pressão."
      }
    ]
  },
  {
    "id": "oleo",
    "title": "A maré trouxe óleo",
    "region": "Nordeste • litoral",
    "biome": "Ecossistemas costeiros",
    "theme": "Derramamento de óleo e fauna marinha",
    "fact": "O Ibama disponibiliza orientações sobre o incidente de óleo nas praias nordestinas e proteção da fauna atingida.",
    "source": "https://www.gov.br/ibama/pt-br/acesso-a-informacao/perguntas-frequentes/manchas-de-oleo",
    "narrative": "Pescadores encontram manchas de óleo e animais afetados. A pesca e o turismo sofrem perdas; a resposta cabe a equipes especializadas.",
    "role": "Rosa, pescadora artesanal",
    "event": "Novas manchas atingem áreas de reprodução; equipes ambientais registram perdas de fauna e comunidades pedem assistência.",
    "theory": "Beck (2011); Morin (2015); Jasanoff (2003)",
    "concept": "A resposta depende de evidências, acesso desigual a recursos, participação e coordenação institucional.",
    "choices": [
      {
        "text": "Limpeza especializada e proteção da fauna",
        "effect": {
          "ambiente": 14,
          "saude": 5,
          "justica": -3,
          "recursos": -14,
          "confianca": 4
        },
        "feedback": "A prevenção e a infraestrutura recebem apoio; a assistência direta permanece limitada."
      },
      {
        "text": "Vigilância de saúde e segurança alimentar",
        "effect": {
          "ambiente": -4,
          "saude": 17,
          "justica": 6,
          "recursos": -17,
          "confianca": 5
        },
        "feedback": "A assistência imediata melhora; a origem do problema ainda exige intervenção."
      },
      {
        "text": "Apoio a pescadores e trabalhadores afetados",
        "effect": {
          "ambiente": 3,
          "saude": 7,
          "justica": 16,
          "recursos": -20,
          "confianca": 9
        },
        "feedback": "A proteção alcança grupos vulneráveis, mas parte da infraestrutura continua sob pressão."
      }
    ]
  },
  {
    "id": "calor",
    "title": "A cidade não esfria",
    "region": "Brasil • áreas urbanas",
    "biome": "Multibiomas",
    "theme": "Calor extremo e saúde do trabalhador",
    "fact": "O Ministério reuniu especialistas e trabalhadores para discutir estratégias de proteção diante do calor extremo.",
    "source": "https://www.gov.br/saude/pt-br/assuntos/noticias/2026/novembro/ministerio-da-saude-realiza-evento-para-construir-estrategias-de-protecao-de-trabalhadores-contra-o-calor-extremo",
    "narrative": "Trabalhadores ao ar livre, idosos e estudantes enfrentam temperaturas elevadas. Algumas famílias não têm acesso a ambientes frescos.",
    "role": "José, trabalhador da limpeza urbana",
    "event": "As noites continuam quentes. Uma unidade de saúde relata agravamento de casos associados ao calor.",
    "theory": "Beck (2011); Morin (2015); Jasanoff (2003)",
    "concept": "A resposta depende de evidências, acesso desigual a recursos, participação e coordenação institucional.",
    "choices": [
      {
        "text": "Sombreamento, água e infraestrutura térmica",
        "effect": {
          "ambiente": 14,
          "saude": 5,
          "justica": -3,
          "recursos": -14,
          "confianca": 4
        },
        "feedback": "A prevenção e a infraestrutura recebem apoio; a assistência direta permanece limitada."
      },
      {
        "text": "Atendimento e proteção à saúde do trabalhador",
        "effect": {
          "ambiente": -4,
          "saude": 17,
          "justica": 6,
          "recursos": -17,
          "confianca": 5
        },
        "feedback": "A assistência imediata melhora; a origem do problema ainda exige intervenção."
      },
      {
        "text": "Apoio a famílias sem acesso a proteção térmica",
        "effect": {
          "ambiente": 3,
          "saude": 7,
          "justica": 16,
          "recursos": -20,
          "confianca": 9
        },
        "feedback": "A proteção alcança grupos vulneráveis, mas parte da infraestrutura continua sob pressão."
      }
    ]
  },
  {
    "id": "mandioca",
    "title": "A lavoura parou de crescer",
    "region": "Norte",
    "biome": "Amazônia",
    "theme": "Vassoura-de-bruxa da mandioca",
    "fact": "A Embrapa descreve a doença da mandioca associada a fungo do grupo Ceratobasidium.",
    "source": "https://www.embrapa.br/web/mandioca-e-fruticultura/vassoura-de-bruxa-da-mandioca",
    "narrative": "Famílias que dependem da mandioca observam crescimento anormal das plantas. A comunidade teme perder alimento e renda.",
    "role": "Tainá, extensionista rural",
    "event": "Mais propriedades relatam sintomas. O conselho precisa apoiar diagnóstico e segurança alimentar.",
    "theory": "Beck (2011); Morin (2015); Jasanoff (2003)",
    "concept": "A resposta depende de evidências, acesso desigual a recursos, participação e coordenação institucional.",
    "choices": [
      {
        "text": "Diagnóstico especializado e assistência fitossanitária",
        "effect": {
          "ambiente": 14,
          "saude": 5,
          "justica": -3,
          "recursos": -14,
          "confianca": 4
        },
        "feedback": "A prevenção e a infraestrutura recebem apoio; a assistência direta permanece limitada."
      },
      {
        "text": "Garantia de alimentação às famílias afetadas",
        "effect": {
          "ambiente": -4,
          "saude": 17,
          "justica": 6,
          "recursos": -17,
          "confianca": 5
        },
        "feedback": "A assistência imediata melhora; a origem do problema ainda exige intervenção."
      },
      {
        "text": "Apoio técnico e renda para agricultores familiares",
        "effect": {
          "ambiente": 3,
          "saude": 7,
          "justica": 16,
          "recursos": -20,
          "confianca": 9
        },
        "feedback": "A proteção alcança grupos vulneráveis, mas parte da infraestrutura continua sob pressão."
      }
    ]
  }
] as Scenario[]);
