import type {Question} from '../types';
export const graduacaoEvidencias:Question[] = [
  {
    "id": "graduacao-df-v21-0",
    "scenario": "df",
    "level": "graduacao",
    "phase": 0,
    "prompt": "Qual erro ocorre ao inferir exposição individual de uma área queimada nacional?",
    "options": [
      "Falácia ecológica e incompatibilidade de escalas",
      "Controle experimental perfeito",
      "Validação externa automática",
      "Generalização causal válida"
    ],
    "correct": 0,
    "explanation": "Indicadores agregados não determinam exposição individual.",
    "reference": "MapBiomas • https://raf.ia.mapbiomas.org/raf2025/publication-web-resources/html/publication-5.html"
  },
  {
    "id": "graduacao-df-v21-1",
    "scenario": "df",
    "level": "graduacao",
    "phase": 1,
    "prompt": "Como comparar as fontes IPAM, Reuters e MapBiomas?",
    "options": [
      "Distinguir relato jornalístico, levantamento e série de mapeamento",
      "Tratá-las como réplicas do mesmo instrumento",
      "Excluir a dimensão temporal",
      "Confundir ocorrência local e total nacional"
    ],
    "correct": 0,
    "explanation": "Triangulação exige entender unidade, método e propósito.",
    "reference": "MapBiomas • https://raf.ia.mapbiomas.org/raf2025/publication-web-resources/html/publication-5.html"
  },
  {
    "id": "graduacao-df-v21-2",
    "scenario": "df",
    "level": "graduacao",
    "phase": 3,
    "prompt": "Qual desenho avalia desigualdade de exposição ao PM2,5?",
    "options": [
      "Dados georreferenciados, tempo de exposição e vulnerabilidade com análise de confundidores",
      "Média nacional única",
      "Apenas entrevistas sem contexto espacial",
      "Somente imagens regionais"
    ],
    "correct": 0,
    "explanation": "A distribuição social requer desenho multiescalar.",
    "reference": "Reuters/UOL • https://economia.uol.com.br/noticias/reuters/2024/09/17/fumaca-de-incendios-florestais-cobre-brasilia-e-provoca-fechamento-de-escolas.htm"
  },
  {
    "id": "graduacao-amazonia-v21-0",
    "scenario": "amazonia",
    "level": "graduacao",
    "phase": 0,
    "prompt": "Qual limitação de comparar níveis do Rio Negro em duas datas de outubro?",
    "options": [
      "Não permite estimar tendência climática sem série longa e contexto",
      "Prova atribuição antropogênica isoladamente",
      "Controla todas as covariáveis",
      "Define causalidade de uso da terra"
    ],
    "correct": 0,
    "explanation": "Uma comparação é evidência descritiva, não série causal.",
    "reference": "NASA Earth Observatory • https://science.nasa.gov/earth/earth-observatory/drought-on-the-rio-negro-151961/"
  },
  {
    "id": "graduacao-amazonia-v21-1",
    "scenario": "amazonia",
    "level": "graduacao",
    "phase": 1,
    "prompt": "Qual análise é coerente com a abordagem de Latour?",
    "options": [
      "Rastrear mediações entre sensores, rios, agentes econômicos e comunidades",
      "Isolar o rio como realidade sem sociedade",
      "Reduzir política a ruído",
      "Tratar o sensor como ator infalível"
    ],
    "correct": 0,
    "explanation": "As associações sociotécnicas constituem a controvérsia.",
    "reference": "NASA Earth Observatory • https://science.nasa.gov/earth/earth-observatory/intense-widespread-drought-grips-south-america-153447/"
  },
  {
    "id": "graduacao-amazonia-v21-2",
    "scenario": "amazonia",
    "level": "graduacao",
    "phase": 3,
    "prompt": "Como distinguir associação entre focos e desmatamento de causalidade?",
    "options": [
      "Integrar série temporal, classificação, evidência de campo e hipóteses alternativas",
      "Usar apenas proximidade visual",
      "Assumir causalidade por correlação",
      "Eliminar dados discordantes"
    ],
    "correct": 0,
    "explanation": "Inferência causal exige convergência de métodos e mecanismos.",
    "reference": "NASA Earth Observatory • https://science.nasa.gov/earth/earth-observatory/fires-rage-along-brazils-deforestation-frontier-153175/"
  },
  {
    "id": "graduacao-pantanal-v21-0",
    "scenario": "pantanal",
    "level": "graduacao",
    "phase": 0,
    "prompt": "Qual limitação tem um indicador de focos ativos?",
    "options": [
      "Depende da resolução, revisita, persistência e condições de observação",
      "É equivalente à área queimada",
      "Mede todas as espécies perdidas",
      "É independente do sensor"
    ],
    "correct": 0,
    "explanation": "Focos são detecções condicionadas ao instrumento.",
    "reference": "NASA Earth Observatory • https://science.nasa.gov/earth/earth-observatory/early-fires-in-brazils-pantanal-152925/"
  },
  {
    "id": "graduacao-pantanal-v21-1",
    "scenario": "pantanal",
    "level": "graduacao",
    "phase": 1,
    "prompt": "Que estratégia sustenta interpretação de falsa cor?",
    "options": [
      "Documentar composição de bandas, escala e validação em campo",
      "Apresentar cores sem legenda",
      "Tratar a imagem como reprodução natural",
      "Inferir causas por cor apenas"
    ],
    "correct": 0,
    "explanation": "A visualização é uma representação construída.",
    "reference": "NASA Earth Observatory • https://science.nasa.gov/earth/earth-observatory/early-fires-in-brazils-pantanal-152925/"
  },
  {
    "id": "graduacao-pantanal-v21-2",
    "scenario": "pantanal",
    "level": "graduacao",
    "phase": 3,
    "prompt": "Qual desenho permite investigar recuperação do ecossistema?",
    "options": [
      "Monitoramento longitudinal de funções, diversidade e referência comparável",
      "Uma medida imediatamente após o fogo",
      "Só número de brigadistas",
      "Apenas orçamento anunciado"
    ],
    "correct": 0,
    "explanation": "Recuperação é multidimensional e temporal.",
    "reference": "NASA Earth Observatory • https://science.nasa.gov/earth/earth-observatory/early-fires-in-brazils-pantanal-152925/"
  },
  {
    "id": "graduacao-pampa-v21-0",
    "scenario": "pampa",
    "level": "graduacao",
    "phase": 0,
    "prompt": "Como avaliar atribuição climática de um evento extremo?",
    "options": [
      "Comparar probabilidades em mundos factuais e contrafactuais modelados",
      "Usar um evento como prova absoluta",
      "Ignorar variabilidade interna",
      "Deduzir causa pela fotografia"
    ],
    "correct": 0,
    "explanation": "Atribuição envolve contrafactuais, modelos e incertezas.",
    "reference": "NASA Earth Observatory • https://science.nasa.gov/earth/earth-observatory/floods-engulf-porto-alegre-152795/"
  },
  {
    "id": "graduacao-pampa-v21-1",
    "scenario": "pampa",
    "level": "graduacao",
    "phase": 1,
    "prompt": "Qual princípio de Jasanoff orienta o reassentamento?",
    "options": [
      "Examinar vulnerabilidade, distribuição, enquadramento e aprendizagem",
      "Otimizar apenas velocidade da obra",
      "Excluir moradores das decisões",
      "Tratar risco como tecnicamente resolvido"
    ],
    "correct": 0,
    "explanation": "Tecnologias da humildade ampliam a deliberação.",
    "reference": "NASA Earth Observatory • https://science.nasa.gov/earth/earth-observatory/floods-engulf-porto-alegre-152795/"
  },
  {
    "id": "graduacao-pampa-v21-2",
    "scenario": "pampa",
    "level": "graduacao",
    "phase": 3,
    "prompt": "Qual indicador complementa a extensão inundada?",
    "options": [
      "Exposição por grupo, deslocamento e acesso à recuperação",
      "Apenas cor da água",
      "Número de pixels sem população",
      "Área como única medida de dano"
    ],
    "correct": 0,
    "explanation": "Justiça exige avaliar efeitos diferenciados.",
    "reference": "NASA Earth Observatory • https://science.nasa.gov/earth/earth-observatory/floods-engulf-porto-alegre-152795/"
  },
  {
    "id": "graduacao-caatinga-v21-0",
    "scenario": "caatinga",
    "level": "graduacao",
    "phase": 0,
    "prompt": "Como operacionalizar a seleção sociocultural do risco em pesquisa?",
    "options": [
      "Comparar repertórios, instituições e práticas com entrevistas e indicadores",
      "Atribuir a todos o mesmo ranking",
      "Reduzir percepções à ignorância",
      "Dispensar análise de acesso à água"
    ],
    "correct": 0,
    "explanation": "Douglas e Wildavsky relacionam seleção de riscos a organização social.",
    "reference": "ANA • https://www.gov.br/ana/pt-br/assuntos/monitoramento-e-eventos-criticos/eventos-criticos/monitor-de-secas"
  },
  {
    "id": "graduacao-caatinga-v21-1",
    "scenario": "caatinga",
    "level": "graduacao",
    "phase": 1,
    "prompt": "Qual limitação de um índice composto de seca?",
    "options": [
      "Pode ocultar diferenças entre déficit meteorológico e impactos locais",
      "É sempre causal e completo",
      "Elimina toda escolha metodológica",
      "Dispensa análise temporal"
    ],
    "correct": 0,
    "explanation": "Indicadores compostos exigem desagregação.",
    "reference": "ANA • https://www.gov.br/ana/pt-br/assuntos/monitoramento-e-eventos-criticos/eventos-criticos/monitor-de-secas"
  },
  {
    "id": "graduacao-caatinga-v21-2",
    "scenario": "caatinga",
    "level": "graduacao",
    "phase": 3,
    "prompt": "Qual critério de governança reduz iniquidades no racionamento?",
    "options": [
      "Critérios públicos, participação e revisão dos efeitos distributivos",
      "Acesso definido apenas por preço",
      "Regras ocultas",
      "Prioridade a quem já tem estoque"
    ],
    "correct": 0,
    "explanation": "Governança transparente permite avaliar justiça.",
    "reference": "ANA • https://www.gov.br/ana/pt-br/assuntos/monitoramento-e-eventos-criticos/eventos-criticos/monitor-de-secas"
  },
  {
    "id": "graduacao-atlantica-v21-0",
    "scenario": "atlantica",
    "level": "graduacao",
    "phase": 0,
    "prompt": "Qual cuidado é necessário ao usar o Atlas de 2017 como baseline?",
    "options": [
      "Verificar comparabilidade das definições e métodos em séries posteriores",
      "Assumir continuidade metodológica automática",
      "Ignorar denominadores",
      "Usar data de acesso como data da coleta"
    ],
    "correct": 0,
    "explanation": "Séries exigem comparabilidade conceitual.",
    "reference": "ANA • https://www.gov.br/ana/pt-br/assuntos/saneamento-basico/saneamento-basico-no-brasil/panorama-do-saneamento-no-brasil-1/panorama-do-saneamento-no-brasil"
  },
  {
    "id": "graduacao-atlantica-v21-1",
    "scenario": "atlantica",
    "level": "graduacao",
    "phase": 1,
    "prompt": "Como estudar confiança em sistemas peritos em saneamento?",
    "options": [
      "Examinar transparência, experiências, accountability e resultados",
      "Medir apenas aceitação declarada",
      "Assumir competência infalível",
      "Excluir a relação institucional"
    ],
    "correct": 0,
    "explanation": "Giddens permite analisar dependência de conhecimentos especializados.",
    "reference": "ANA • https://www.gov.br/ana/pt-br/assuntos/saneamento-basico/saneamento-basico-no-brasil/panorama-do-saneamento-no-brasil-1/panorama-do-saneamento-no-brasil"
  },
  {
    "id": "graduacao-atlantica-v21-2",
    "scenario": "atlantica",
    "level": "graduacao",
    "phase": 3,
    "prompt": "Qual desenho identifica desigualdade de saneamento sem confundir correlação com causalidade?",
    "options": [
      "Análise espacial e longitudinal, covariáveis e triangulação qualitativa",
      "Um mapa estático como prova causal",
      "Apenas média municipal",
      "Uma entrevista universalizada"
    ],
    "correct": 0,
    "explanation": "Métodos complementares qualificam inferências.",
    "reference": "ANA • https://www.gov.br/ana/pt-br/assuntos/saneamento-basico/saneamento-basico-no-brasil/panorama-do-saneamento-no-brasil-1/panorama-do-saneamento-no-brasil"
  },
  {
    "id": "graduacao-nuclear-v21-0",
    "scenario": "nuclear",
    "level": "graduacao",
    "phase": 0,
    "prompt": "Qual análise de representações sociais do risco mobiliza Joffe?",
    "options": [
      "Examinar imagens, afetos, narrativas e circulação de sentidos",
      "Reduzir a percepção a probabilidades numéricas",
      "Presumir homogeneidade cultural",
      "Desconsiderar mediação comunicativa"
    ],
    "correct": 0,
    "explanation": "Representações organizam a interpretação social do risco.",
    "reference": "ONU • https://www.un.org/disarmament/tpnw/"
  },
  {
    "id": "graduacao-nuclear-v21-1",
    "scenario": "nuclear",
    "level": "graduacao",
    "phase": 1,
    "prompt": "Por que separar adoção de tratado e percepção de segurança?",
    "options": [
      "São dimensões normativa, institucional e subjetiva distintas",
      "Um tratado elimina todo risco",
      "Percepção é sempre cálculo técnico",
      "Norma garante adesão automática"
    ],
    "correct": 0,
    "explanation": "Governança e percepção não são equivalentes.",
    "reference": "ONU • https://www.un.org/disarmament/tpnw/"
  },
  {
    "id": "graduacao-nuclear-v21-2",
    "scenario": "nuclear",
    "level": "graduacao",
    "phase": 3,
    "prompt": "Qual critério ético orienta um conselho civil sob incerteza?",
    "options": [
      "Proteção equitativa, participação, verificação e revisão de decisões",
      "Maximizar medo",
      "Delegar toda deliberação a rumores",
      "Prometer segurança total"
    ],
    "correct": 0,
    "explanation": "A análise CTSA inclui evidências, valores e responsabilidade pública.",
    "reference": "ONU • https://www.un.org/disarmament/tpnw/"
  }
];
