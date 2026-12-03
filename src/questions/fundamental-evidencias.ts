import type {Question} from '../types';
export const fundamentalEvidencias:Question[] = [
  {
    "id": "fundamental-df-v21-0",
    "scenario": "df",
    "level": "fundamental",
    "phase": 0,
    "prompt": "Se 8,7 de 12,7 milhões de hectares queimados em 2025 estavam no Cerrado, o que isso indica?",
    "options": [
      "Mais da metade da área queimada estava no Cerrado",
      "Menos de um décimo",
      "Todo o Brasil queimou",
      "Não houve fogo em outros biomas"
    ],
    "correct": 0,
    "explanation": "8,7 ÷ 12,7 ≈ 69%; compare áreas, não número de incêndios.",
    "reference": "MapBiomas • https://raf.ia.mapbiomas.org/raf2025/publication-web-resources/html/publication-5.html"
  },
  {
    "id": "fundamental-df-v21-1",
    "scenario": "df",
    "level": "fundamental",
    "phase": 1,
    "prompt": "O vídeo sobre a fumaça no DF e uma imagem regional de satélite mostram exatamente a mesma coisa?",
    "options": [
      "Não; têm escalas e pontos de vista diferentes",
      "Sim, toda imagem mostra a mesma região",
      "O vídeo mede PM2,5 diretamente",
      "O satélite mostra a saúde de cada aluno"
    ],
    "correct": 0,
    "explanation": "Uma fonte documenta o episódio local; a outra, a distribuição regional.",
    "reference": "NASA Earth Observatory • https://science.nasa.gov/earth/earth-observatory/smoke-fills-south-american-skies-153295/"
  },
  {
    "id": "fundamental-df-v21-2",
    "scenario": "df",
    "level": "fundamental",
    "phase": 3,
    "prompt": "A escola quer proteger estudantes com asma. Qual dado deve complementar imagens de fumaça?",
    "options": [
      "Medições locais de qualidade do ar",
      "A cor das paredes",
      "Número de salas",
      "Tamanho da mochila"
    ],
    "correct": 0,
    "explanation": "Imagens não medem por si sós a exposição respiratória local.",
    "reference": "Reuters/UOL • https://economia.uol.com.br/noticias/reuters/2024/09/17/fumaca-de-incendios-florestais-cobre-brasilia-e-provoca-fechamento-de-escolas.htm"
  },
  {
    "id": "fundamental-amazonia-v21-0",
    "scenario": "amazonia",
    "level": "fundamental",
    "phase": 0,
    "prompt": "No Rio Negro, 19,59 m em 2022 e 15,14 m em 2023. Qual foi a diferença?",
    "options": [
      "4,45 m",
      "34,73 m",
      "0,45 m",
      "5,14 m"
    ],
    "correct": 0,
    "explanation": "19,59 − 15,14 = 4,45 m.",
    "reference": "NASA Earth Observatory • https://science.nasa.gov/earth/earth-observatory/drought-on-the-rio-negro-151961/"
  },
  {
    "id": "fundamental-amazonia-v21-1",
    "scenario": "amazonia",
    "level": "fundamental",
    "phase": 1,
    "prompt": "Ao comparar duas imagens Landsat do rio, o que deve ser observado?",
    "options": [
      "Margens, datas e área representada",
      "Somente as letras do mapa",
      "Só a cor do céu",
      "A marca do computador"
    ],
    "correct": 0,
    "explanation": "A interpretação exige contexto espacial e temporal.",
    "reference": "NASA Earth Observatory • https://science.nasa.gov/earth/earth-observatory/drought-on-the-rio-negro-151961/"
  },
  {
    "id": "fundamental-amazonia-v21-2",
    "scenario": "amazonia",
    "level": "fundamental",
    "phase": 3,
    "prompt": "Por que a seca do rio pode afetar o preço de alimentos?",
    "options": [
      "Pode dificultar transporte e abastecimento",
      "O rio determina preços sozinho",
      "A seca cria novos barcos",
      "O transporte fica sempre mais rápido"
    ],
    "correct": 0,
    "explanation": "A escassez pode afetar cadeias logísticas.",
    "reference": "NASA Earth Observatory • https://science.nasa.gov/earth/earth-observatory/drought-on-the-rio-negro-151961/"
  },
  {
    "id": "fundamental-pantanal-v21-0",
    "scenario": "pantanal",
    "level": "fundamental",
    "phase": 0,
    "prompt": "A notícia menciona 549 focos. O que é um foco detectado?",
    "options": [
      "Um sinal de fogo observado pelo sensor",
      "549 hectares queimados exatamente",
      "549 árvores",
      "549 municípios"
    ],
    "correct": 0,
    "explanation": "Focos e área queimada são grandezas distintas.",
    "reference": "NASA Earth Observatory • https://science.nasa.gov/earth/earth-observatory/early-fires-in-brazils-pantanal-152925/"
  },
  {
    "id": "fundamental-pantanal-v21-1",
    "scenario": "pantanal",
    "level": "fundamental",
    "phase": 1,
    "prompt": "Na imagem de falsa cor, por que consultar a legenda?",
    "options": [
      "As cores representam dados processados",
      "As cores sempre são as vistas a olho nu",
      "A legenda mede o vento",
      "A legenda substitui a imagem"
    ],
    "correct": 0,
    "explanation": "As bandas espectrais são representadas por cores.",
    "reference": "NASA Earth Observatory • https://science.nasa.gov/earth/earth-observatory/early-fires-in-brazils-pantanal-152925/"
  },
  {
    "id": "fundamental-pantanal-v21-2",
    "scenario": "pantanal",
    "level": "fundamental",
    "phase": 3,
    "prompt": "Qual grupo pode ser afetado mesmo longe da frente de fogo?",
    "options": [
      "Moradores atingidos pela fumaça",
      "Apenas árvores em chamas",
      "Nenhum morador",
      "Somente quem observa mapas"
    ],
    "correct": 0,
    "explanation": "O transporte atmosférico espalha poluentes.",
    "reference": "NASA Earth Observatory • https://science.nasa.gov/earth/earth-observatory/early-fires-in-brazils-pantanal-152925/"
  },
  {
    "id": "fundamental-pampa-v21-0",
    "scenario": "pampa",
    "level": "fundamental",
    "phase": 0,
    "prompt": "A imagem de 8 de maio mostra água em áreas urbanas. Qual informação falta para saber quem precisa de ajuda?",
    "options": [
      "Localização e necessidades das pessoas",
      "Só a cor da água",
      "A idade do satélite",
      "Nome das nuvens"
    ],
    "correct": 0,
    "explanation": "Mapas precisam ser articulados a dados sociais.",
    "reference": "NASA Earth Observatory • https://science.nasa.gov/earth/earth-observatory/floods-engulf-porto-alegre-152795/"
  },
  {
    "id": "fundamental-pampa-v21-1",
    "scenario": "pampa",
    "level": "fundamental",
    "phase": 1,
    "prompt": "Por que não se deve atravessar uma rua alagada?",
    "options": [
      "A profundidade e a corrente podem ser perigosas",
      "A água é sempre rasa",
      "O asfalto elimina o risco",
      "A corrente é sempre visível"
    ],
    "correct": 0,
    "explanation": "O risco não pode ser avaliado apenas pela aparência.",
    "reference": "NASA Earth Observatory • https://science.nasa.gov/earth/earth-observatory/floods-engulf-porto-alegre-152795/"
  },
  {
    "id": "fundamental-pampa-v21-2",
    "scenario": "pampa",
    "level": "fundamental",
    "phase": 3,
    "prompt": "Uma foto de uma área antes e depois da enchente ajuda a identificar o quê?",
    "options": [
      "Mudanças na extensão da água",
      "O número exato de moradores",
      "A data de toda chuva futura",
      "A renda de cada família"
    ],
    "correct": 0,
    "explanation": "A comparação visual evidencia mudanças, não todos os impactos.",
    "reference": "NASA Earth Observatory • https://science.nasa.gov/earth/earth-observatory/floods-engulf-porto-alegre-152795/"
  },
  {
    "id": "fundamental-caatinga-v21-0",
    "scenario": "caatinga",
    "level": "fundamental",
    "phase": 0,
    "prompt": "O Monitor de Secas combina dados para saber o quê?",
    "options": [
      "A gravidade da seca e seus impactos",
      "A cor dos carros",
      "A quantidade de estrelas",
      "A altura das casas"
    ],
    "correct": 0,
    "explanation": "A seca envolve clima e consequências.",
    "reference": "ANA • https://www.gov.br/ana/pt-br/assuntos/monitoramento-e-eventos-criticos/eventos-criticos/monitor-de-secas"
  },
  {
    "id": "fundamental-caatinga-v21-1",
    "scenario": "caatinga",
    "level": "fundamental",
    "phase": 1,
    "prompt": "Uma família usa 100 L e reduz o uso em 20 L. Quanto resta?",
    "options": [
      "80 L",
      "120 L",
      "20 L",
      "100 L"
    ],
    "correct": 0,
    "explanation": "100 − 20 = 80 litros.",
    "reference": "ANA • https://www.gov.br/ana/pt-br/assuntos/monitoramento-e-eventos-criticos/eventos-criticos/monitor-de-secas"
  },
  {
    "id": "fundamental-caatinga-v21-2",
    "scenario": "caatinga",
    "level": "fundamental",
    "phase": 3,
    "prompt": "Por que a seca pode afetar também a alimentação?",
    "options": [
      "Diminui água disponível para cultivos e animais",
      "Aumenta toda produção",
      "Não afeta o solo",
      "Cria chuvas diárias"
    ],
    "correct": 0,
    "explanation": "Água, produção e alimentação estão conectadas.",
    "reference": "ANA • https://www.gov.br/ana/pt-br/assuntos/monitoramento-e-eventos-criticos/eventos-criticos/monitor-de-secas"
  },
  {
    "id": "fundamental-atlantica-v21-0",
    "scenario": "atlantica",
    "level": "fundamental",
    "phase": 0,
    "prompt": "Em 2017, 38,6% dos esgotos não tinham coleta nem tratamento. Isso equivale aproximadamente a quantos de cada 100?",
    "options": [
      "39",
      "4",
      "86",
      "100"
    ],
    "correct": 0,
    "explanation": "38,6% é aproximadamente 39 de cada 100.",
    "reference": "ANA • https://www.gov.br/ana/pt-br/assuntos/saneamento-basico/saneamento-basico-no-brasil/panorama-do-saneamento-no-brasil-1/panorama-do-saneamento-no-brasil"
  },
  {
    "id": "fundamental-atlantica-v21-1",
    "scenario": "atlantica",
    "level": "fundamental",
    "phase": 1,
    "prompt": "Qual é a diferença entre coletar e tratar esgoto?",
    "options": [
      "Coletar transporta; tratar reduz contaminantes",
      "São sempre a mesma ação",
      "Tratar só troca a cor",
      "Coletar elimina todos os microrganismos"
    ],
    "correct": 0,
    "explanation": "A rede e as estações têm funções complementares.",
    "reference": "ANA • https://www.gov.br/ana/pt-br/assuntos/saneamento-basico/saneamento-basico-no-brasil/panorama-do-saneamento-no-brasil-1/panorama-do-saneamento-no-brasil"
  },
  {
    "id": "fundamental-atlantica-v21-2",
    "scenario": "atlantica",
    "level": "fundamental",
    "phase": 3,
    "prompt": "Por que proteger o rio beneficia bairros distantes?",
    "options": [
      "A água circula e pode levar poluição a jusante",
      "Rios não se conectam",
      "Só a margem importa",
      "Toda poluição fica parada"
    ],
    "correct": 0,
    "explanation": "Os impactos se propagam pela bacia hidrográfica.",
    "reference": "ANA • https://www.gov.br/ana/pt-br/assuntos/saneamento-basico/saneamento-basico-no-brasil/panorama-do-saneamento-no-brasil-1/panorama-do-saneamento-no-brasil"
  },
  {
    "id": "fundamental-nuclear-v21-0",
    "scenario": "nuclear",
    "level": "fundamental",
    "phase": 0,
    "prompt": "O tratado de 2017 foi feito para qual finalidade geral?",
    "options": [
      "Proibir armas nucleares",
      "Prever chuva",
      "Controlar esgoto",
      "Medir florestas"
    ],
    "correct": 0,
    "explanation": "O tratado integra iniciativas internacionais de desarmamento.",
    "reference": "ONU • https://www.un.org/disarmament/tpnw/"
  },
  {
    "id": "fundamental-nuclear-v21-1",
    "scenario": "nuclear",
    "level": "fundamental",
    "phase": 1,
    "prompt": "Uma mensagem diz que há uma crise, mas não cita fonte. O que fazer?",
    "options": [
      "Verificar em fontes oficiais e confiáveis",
      "Encaminhar sem ler",
      "Inventar detalhes",
      "Tomar como prova"
    ],
    "correct": 0,
    "explanation": "Verificar antes de compartilhar reduz desinformação.",
    "reference": "ONU • https://www.un.org/disarmament/tpnw/"
  },
  {
    "id": "fundamental-nuclear-v21-2",
    "scenario": "nuclear",
    "level": "fundamental",
    "phase": 3,
    "prompt": "Por que ouvir pessoas com necessidades diferentes numa emergência?",
    "options": [
      "Elas podem precisar de apoios distintos",
      "Todos têm recursos idênticos",
      "O diálogo atrapalha sempre",
      "Só especialistas sentem risco"
    ],
    "correct": 0,
    "explanation": "A proteção depende das necessidades concretas.",
    "reference": "ONU • https://www.un.org/disarmament/tpnw/"
  }
];
