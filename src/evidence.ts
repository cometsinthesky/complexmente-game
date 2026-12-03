export type Evidence = [string,string,string,string,string];
export const evidence: Record<string,Evidence[]> = {
  "df": [
    [
      "Reuters / UOL",
      "Fumaça de incêndios florestais cobre Brasília e provoca fechamento de escolas",
      "17/09/2024",
      "https://economia.uol.com.br/noticias/reuters/2024/09/17/fumaca-de-incendios-florestais-cobre-brasilia-e-provoca-fechamento-de-escolas.htm",
      "A rede escolar pôde avaliar a suspensão de aulas diante dos efeitos da fumaça."
    ],
    [
      "IPAM",
      "Área queimada no DF em setembro já é 24% maior que entre janeiro e agosto",
      "setembro de 2024",
      "https://ipam.org.br/area-queimada-no-df-em-setembro-ja-e-24-maior-do-que-a-registrada-entre-janeiro-e-agosto/",
      "O levantamento registrou mais de 1.338 hectares de vegetação nativa atingida no Parque Nacional durante a ocorrência."
    ],
    [
      "MapBiomas",
      "Relatório Anual do Fogo – 2025, síntese",
      "2026",
      "https://raf.ia.mapbiomas.org/raf2025/publication-web-resources/html/publication-5.html",
      "Em 2025 foram mapeados 12,7 milhões de hectares queimados no Brasil, dos quais cerca de 8,7 milhões no Cerrado."
    ],
    [
      "Jornal Nacional / g1",
      "Fumaça do incêndio no Parque Nacional se espalha por Brasília",
      "16/09/2024",
      "https://www.youtube.com/watch?v=24_XeCSv4HQ",
      "Registro jornalístico em vídeo do episódio no DF."
    ]
  ],
  "amazonia": [
    [
      "NASA Earth Observatory",
      "Fires Rage Along Brazil’s Deforestation Frontier",
      "12/08/2024",
      "https://science.nasa.gov/earth/earth-observatory/fires-rage-along-brazils-deforestation-frontier-153175/",
      "Imagens Aqua/MODIS registraram fumaça nos estados do Amazonas e Pará em 4 de agosto."
    ],
    [
      "NASA Earth Observatory",
      "Drought on the Rio Negro",
      "18/10/2023",
      "https://science.nasa.gov/earth/earth-observatory/drought-on-the-rio-negro-151961/",
      "Em 8/10/2022 o nível do Rio Negro era 19,59 m; em 3/10/2023 era 15,14 m. As imagens permitem comparar as margens."
    ],
    [
      "NASA Earth Observatory",
      "Intense, Widespread Drought Grips South America",
      "15/10/2024",
      "https://science.nasa.gov/earth/earth-observatory/intense-widespread-drought-grips-south-america-153447/",
      "A estiagem afetou transporte, agricultura e geração hidrelétrica; imagens Landsat mostram o Solimões em 2021 e 2024."
    ]
  ],
  "pantanal": [
    [
      "NASA Earth Observatory",
      "Early Fires in Brazil’s Pantanal",
      "14/06/2024",
      "https://science.nasa.gov/earth/earth-observatory/early-fires-in-brazils-pantanal-152925/",
      "Até 11 de junho de 2024, o INPE registrou 549 focos ativos no Pantanal, conforme a reportagem científica; não são 549 hectares."
    ],
    [
      "NOAA Climate.gov",
      "El Niño and La Niña: Frequently asked questions",
      "2016 (página de referência)",
      "https://www.climate.gov/news-features/understanding-climate/el-nino-and-la-nina-frequently-asked-questions",
      "ENSO altera padrões de circulação atmosférica e precipitação; impactos variam no espaço e no tempo."
    ]
  ],
  "pampa": [
    [
      "NASA Earth Observatory",
      "Floods Engulf Porto Alegre",
      "09/05/2024",
      "https://science.nasa.gov/earth/earth-observatory/floods-engulf-porto-alegre-152795/",
      "Landsat registrou a inundação em 8 de maio; MODIS mapeou a extensão regional em 6 de maio."
    ],
    [
      "NOAA Climate.gov",
      "El Niño & La Niña (ENSO)",
      "página de referência",
      "https://www.climate.gov/enso",
      "O ENSO é um padrão natural de variabilidade do Pacífico tropical; previsões exigem interpretação probabilística."
    ]
  ],
  "caatinga": [
    [
      "ANA",
      "Monitoramento de Secas",
      "página institucional",
      "https://www.gov.br/ana/pt-br/assuntos/monitoramento-e-eventos-criticos/eventos-criticos/monitor-de-secas",
      "O Monitor de Secas começou em 2014 no Nordeste e combina indicadores climáticos e impactos."
    ],
    [
      "ANA",
      "Monitor de Secas – dezembro de 2024",
      "dezembro de 2024",
      "https://monitordesecas.ana.gov.br/mapa?ano=2024&mes=12",
      "Mapa histórico para comparar intensidade e extensão da seca por região."
    ]
  ],
  "atlantica": [
    [
      "ANA",
      "Panorama do Saneamento no Brasil",
      "Atlas Esgotos de 2017",
      "https://www.gov.br/ana/pt-br/assuntos/saneamento-basico/saneamento-basico-no-brasil/panorama-do-saneamento-no-brasil-1/panorama-do-saneamento-no-brasil",
      "O Atlas de 2017 estimou 38,6% dos esgotos produzidos sem coleta nem tratamento. É um dado histórico, não uma estimativa de 2026."
    ],
    [
      "ANA",
      "Atlas Esgotos: Despoluição de Bacias Hidrográficas",
      "2017",
      "https://www.ana.gov.br/atlasesgotos/",
      "O lançamento de esgoto sem tratamento adequado afeta a qualidade hídrica e os usos a jusante."
    ]
  ],
  "nuclear": [
    [
      "Nações Unidas",
      "Treaty on the Prohibition of Nuclear Weapons",
      "07/07/2017",
      "https://www.un.org/disarmament/tpnw/",
      "O tratado foi adotado em 7 de julho de 2017. O cenário do jogo é hipotético e não representa alerta atual."
    ]
  ]
};

Object.assign(evidence,{
  "prevfogo": [
    [
      "Ibama",
      "Balanço do combate a incêndios florestais no Pará",
      "19/11/2026",
      "https://www.gov.br/ibama/pt-br/assuntos/notas/2026/nota-de-atualizacao-dos-combates-aos-incendios-florestais-no-para-2014-combate-ate-17-11-26-e-fiscalizacao-ate-18-11-26/",
      "221 incêndios extintos até 17/11; 652 profissionais mobilizados."
    ],
    [
      "ICMBio",
      "Mobilização de equipes no Oeste do Pará",
      "03/11/2026, atualização 06/11/2026",
      "https://www.gov.br/icmbio/pt-br/assuntos/noticias/icmbio-mobiliza-equipes-e-aeronaves-para-combater-incendios-florestais-no-oeste-do-para",
      "A operação integrada reúne 526 profissionais e prioriza proteção das comunidades."
    ]
  ],
  "dragas": [
    [
      "PF / Ibama",
      "Combate ao garimpo ilegal no Amazonas",
      "28/09/2026",
      "https://www.gov.br/pf/pt-br/assuntos/noticias/2026/09/pf-e-ibama-combatem-garimpo-ilegal-e-destroem-22-dragas-no-amazonas",
      "A operação registrou 22 dragas e cinco embarcações de apoio inutilizadas."
    ]
  ],
  "pistas": [
    [
      "Casa Civil",
      "Operações contra garimpo ilegal na Terra Indígena Yanomami",
      "04/11/2026",
      "https://www.gov.br/casacivil/pt-br/assuntos/noticias/2026/novembro/governo-federal-retira-de-circulacao-10-aeronaves-e-inutiliza-15-pistas-clandestinas-em-operacoes-contra-o-garimpo-na-terra-yanomami/",
      "15 pistas inutilizadas e 10 aeronaves retiradas de circulação no período julho–outubro."
    ],
    [
      "Ibama",
      "Fiscalização de garimpo ilegal em áreas protegidas de Roraima",
      "04/11/2026, atualização 10/11/2026",
      "https://www.gov.br/ibama/pt-br/assuntos/noticias/2026/ibama-desativa-garimpo-ilegal-em-unidades-de-conservacao-federais-e-terras-indigenas-em-roraima/",
      "O balanço destaca a contaminação por mercúrio e os riscos às comunidades e aos rios."
    ]
  ]
});

Object.assign(evidence,{
  "pandemia": [
    [
      "Ministério da Saúde",
      "Resposta a Emergências",
      "referência institucional",
      "https://www.gov.br/saude/pt-br/composicao/svsa/resposta-a-emergencias",
      "O SUS possui mecanismos de vigilância e mobilização de equipes e insumos em emergências sanitárias."
    ]
  ],
  "dengue": [
    [
      "Secretaria da Saúde do RS",
      "Óbitos por dengue e chikungunya são alerta",
      "04/04/2025",
      "https://saude.rs.gov.br/obitos-por-dengue-e-chikungunya-sao-alerta-para-reforco-na-prevencao-e-tratamento-oportuno",
      "A vigilância estadual publicou alerta para prevenção e atendimento oportuno de arboviroses."
    ]
  ],
  "lepto": [
    [
      "Ministério da Saúde",
      "Orientações para doenças infecciosas no RS",
      "21/06/2024",
      "https://www.gov.br/aids/pt-br/assuntos/noticias/2024/junho/ministerio-da-saude-divulga-orientacoes-para-o-enfrentamento-de-doencas-infecciosas-no-rio-grande-do-sul",
      "O Ministério alertou sobre leptospirose, hepatite A e outras doenças associadas à calamidade de maio."
    ]
  ],
  "greve": [
    [
      "IBGE",
      "Greve dos caminhoneiros leva indústria a ter a maior queda desde 2008",
      "2018",
      "https://agenciadenoticias.ibge.gov.br/agencia-noticias/2012-agencia-de-noticias/noticias/21622-greve-dos-caminhoneiros-leva-industria-a-ter-a-maior-queda-desde-2008",
      "A paralisação de maio de 2018 afetou produção industrial e logística de distribuição."
    ]
  ],
  "soja": [
    [
      "Embrapa",
      "Ferrugem Asiática da Soja",
      "referência técnica",
      "https://www.embrapa.br/en/web/agencia-de-informacao-tecnologica/cultivos/soja/pre-producao/biotecnologia/ferrugem-asiatica-da-soja",
      "A ferrugem asiática está associada ao fungo Phakopsora pachyrhizi; a Embrapa pesquisa resistência genética."
    ]
  ],
  "violencia": [
    [
      "UNICEF / Fogo Cruzado / UFF / CERES",
      "Educação Sob Cerco",
      "2025",
      "https://www.unicef.org/brazil/innocenti/brazil/relatorios/educacao-sob-cerco-2025",
      "O estudo analisa os efeitos do controle territorial armado por facções e milícias sobre escolas públicas da região metropolitana do Rio."
    ]
  ],
  "sus": [
    [
      "Anvisa",
      "Resolução aborda desabastecimento de medicamentos",
      "28/05/2020",
      "https://www.gov.br/anvisa/pt-br/assuntos/noticias-anvisa/2020/resolucao-aborda-desabastecimento-de-medicamentos",
      "A Anvisa publicou medidas temporárias para avaliar o risco de redução da oferta de medicamentos durante a pandemia."
    ]
  ],
  "hospital": [
    [
      "IBGE",
      "Pesquisa Especial sobre as Enchentes de 2024 no RS",
      "referência sobre evento de 2024",
      "https://www.ibge.gov.br/estatisticas/multidominio/meio-ambiente/47278-pesquisa-especial-sobre-as-enchentes-de-2024-no-rio-grande-do-sul.html",
      "O IBGE documenta impactos das enchentes de 2024 sobre a saúde e a vida das pessoas."
    ]
  ],
  "sarampo": [
    [
      "Ministério da Saúde",
      "Atualização de casos de sarampo no Brasil",
      "setembro de 2026",
      "https://www.gov.br/saude/pt-br/assuntos/noticias/2026/setembro/atualizacao-de-casos-de-sarampo-no-brasil",
      "O Ministério intensificou vigilância no Amazonas após casos importados em Tabatinga."
    ]
  ],
  "aviaria": [
    [
      "Ministério da Agricultura e Pecuária",
      "Atualização sobre suspensão de exportações em razão da gripe aviária",
      "2025",
      "https://www.gov.br/agricultura/pt-br/assuntos/noticias/2025/atualizacao-sobre-a-suspensao-de-exportacoes-em-razao-da-gripe-aviaria/",
      "A confirmação de um foco em Montenegro motivou restrições comerciais temporárias."
    ]
  ],
  "botos": [
    [
      "Instituto Mamirauá",
      "Pesquisadores realizam captura científica de botos-vermelhos",
      "2024",
      "https://mamiraua.org.br/noticias/captura-botos/",
      "O Instituto estimou redução de cerca de 15% da população de botos do Lago Tefé após a mortandade de 2023."
    ]
  ],
  "desmata": [
    [
      "INPE",
      "Sistema do INPE aponta 5.731 km² de desmatamento na Amazônia em 2025",
      "2026",
      "https://www.gov.br/inpe/pt-br/assuntos/ultimas-noticias/sistema-do-inpe-aponta-5-731-km2-de-desmatamento-na-amazonia-em-2025",
      "O PRODES consolidou 5.731 km² de desmatamento na Amazônia Legal no período de referência de 2025."
    ]
  ],
  "oleo": [
    [
      "Ibama",
      "Manchas de óleo",
      "referência sobre o incidente de 2019",
      "https://www.gov.br/ibama/pt-br/acesso-a-informacao/perguntas-frequentes/manchas-de-oleo",
      "O Ibama disponibiliza orientações sobre o incidente de óleo nas praias nordestinas e proteção da fauna atingida."
    ]
  ],
  "calor": [
    [
      "Ministério da Saúde",
      "Estratégias de proteção de trabalhadores contra o calor extremo",
      "novembro de 2026",
      "https://www.gov.br/saude/pt-br/assuntos/noticias/2026/novembro/ministerio-da-saude-realiza-evento-para-construir-estrategias-de-protecao-de-trabalhadores-contra-o-calor-extremo",
      "O Ministério reuniu especialistas e trabalhadores para discutir estratégias de proteção diante do calor extremo."
    ]
  ],
  "mandioca": [
    [
      "Embrapa",
      "Vassoura de Bruxa da Mandioca",
      "referência técnica",
      "https://www.embrapa.br/web/mandioca-e-fruticultura/vassoura-de-bruxa-da-mandioca",
      "A Embrapa descreve a doença da mandioca associada a fungo do grupo Ceratobasidium."
    ]
  ]
});

evidence.hospital.push(["CNN Brasil","Chuvas no RS: hospital em Canoas alaga, tem geradores colapsados e prefeitura transfere pacientes","04/05/2024","https://www.cnnbrasil.com.br/nacional/chuvas-no-rs-hospital-em-canoas-alaga-tem-geradores-colapsados-e-prefeitura-transfere-pacientes/","O Hospital de Pronto Socorro de Canoas precisou ser evacuado após a inundação; a continuidade assistencial ficou comprometida."]);
evidence.sus.push(["Ministério da Saúde","Base Nacional de Dados de Ações e Serviços da Assistência Farmacêutica","referência institucional","https://www.gov.br/saude/pt-br/composicao/sectics/daf/bnafar/bnafar","A BNAFAR consolida dados de gestão e distribuição de medicamentos no SUS."]);
