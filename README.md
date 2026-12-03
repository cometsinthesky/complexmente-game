# ComplexMente

## Jogo de Decisões e Conexões entre Ciência, Tecnologia, Sociedade e Ambiente (CTSA)

### V2 - Territórios do Futuro

## [Jogue o ComplexMente Game agora!](https://cometsinthesky.github.io/complexmente-game/)

**ComplexMente** é um jogo educativo interativo desenvolvido
em TypeScript, HTML5, CSS3 e JavaScript.

O projeto aborda complexidade, incerteza, risco,
mudanças climáticas, crises socioambientais, saúde coletiva
e tomada de decisões sociocientíficas.

O jogo foi idealizado para uma dinâmica de grupo no contexto
do Programa de Pós-Graduação em Educação em Ciências
(PPGEduc) da Universidade de Brasília (UnB).

A versão V2 amplia a proposta original, integrando
aprendizagem baseada em jogos, argumentação científica,
gestão de recursos, simulação de crises e elaboração
colaborativa de um Dossiê Climático.

**Desenvolvimento:** Lucas Ferreira  
**Instituição:** Universidade de Brasília - UnB  
**Ano:** 2026  
**Versão:** V2 (2.7.0)  
**Código-fonte:** [Branch v2](https://github.com/cometsinthesky/complexmente-game/tree/v2)

### Características da versão V2

| Recurso | Quantidade |
|---|---:|
| Fases | 4 |
| Equipes por partida | 2 a 4 |
| Etapas educacionais | 3 |
| Registros de questões objetivas | 243 |
| Cenários sociocientíficos | 25 |
| Dilemas CTSA | 25 |
| Serviços para contratação | 65 |
| Acontecimentos emergenciais | 50 |
| Alternativas de investimento emergencial | 150 |
| Imagens documentais catalogadas | 36 |
| Fundos financeiros por equipe | 4 |
| Orçamento inicial por equipe | R$ 400.000 |
| Tempo de apresentação por equipe | 10 minutos |

O banco de questões reúne registros distribuídos por níveis
e fases, incluindo enunciados compartilhados entre etapas.
As imagens catalogadas dependem da disponibilidade das fontes.

O endereço público acima é o endereço original do projeto.
A versão disponibilizada nesse endereço depende da configuração
de publicação do GitHub Pages.

---

## 1. Objetivo

Promover discussões críticas sobre:

- Complexidade dos sistemas naturais e sociais.
- Incertezas no conhecimento científico.
- Riscos associados ao desenvolvimento tecnológico.
- Mudanças climáticas e futuros possíveis.
- Alfabetização científica, visual e midiática para a cidadania.
- Relações entre Ciência, Tecnologia, Sociedade e Ambiente.
- Tomada de decisões baseada em evidências.
- Justiça ambiental e desigualdades sociais.
- Saúde coletiva, segurança alimentar e vulnerabilidade.
- Gestão de recursos públicos e prioridades de investimento.
- Argumentação, negociação e participação coletiva.
- Responsabilidade socioambiental e proposição de soluções.

O jogo não pretende apresentar todas as questões
contemporâneas como problemas de resposta única.

A proposta é reconhecer que situações sociocientíficas
podem envolver conhecimentos científicos,
valores, interesses, riscos e diferentes consequências.

### Contextos de aplicação

- Ensino Fundamental - anos finais.
- Ensino Médio.
- Graduação.

Também pode subsidiar atividades de formação inicial e
continuada de professores e discussões na pós-graduação,
utilizando o banco de questões de Graduação e a mediação docente.

O ComplexMente articula conhecimentos científicos com
situações de investigação, interpretação de evidências,
decisões coletivas e reflexão sobre suas consequências.

---

## 2. Requisitos

A versão V2 utiliza TypeScript e Vite para desenvolvimento
e compilação do projeto.

Tecnologias utilizadas:

- HTML5.
- CSS3.
- TypeScript.
- JavaScript.
- Vite.
- Web Audio API.
- APIs nativas do navegador para geração de arquivos.
- Gerador local de PDF, sem bibliotecas externas adicionais.

Para desenvolvimento local:

- Node.js compatível com Vite 6 (recomenda-se Node.js 22 LTS).
- npm.
- Git.
- Visual Studio Code ou outro editor de código.

Navegadores recomendados:

- Google Chrome.
- Microsoft Edge.
- Mozilla Firefox.

Não é necessário instalar dependências para jogar a versão
já publicada no navegador.

A instalação de dependências é necessária para editar,
executar e compilar o código-fonte.

O núcleo do jogo pode ser executado localmente por um servidor
HTTP. A instalação inicial, o download de imagens remotas e
a consulta às fontes documentais exigem conexão com a internet.
Imagens já baixadas podem ser exibidas localmente.

---

## 3. Instalação

Clone a branch `v2` do repositório:

```bash
git clone -b v2 https://github.com/cometsinthesky/complexmente-game.git
cd complexmente-game
```

Abra a pasta no Visual Studio Code:

```bash
code .
```

Instale as dependências:

```bash
npm install
```

Para baixar as imagens documentais disponíveis para uso local:

```bash
npm run images
```

Algumas imagens são mantidas como referências remotas.
O download depende da disponibilidade das URLs e das
condições de uso dos respectivos acervos.

### Execução local

```bash
npm run dev
```

Acesse o endereço indicado pelo Vite no terminal.

### Compilação

Para verificar os tipos TypeScript e gerar a versão de distribuição:

```bash
npm run build
```

Os arquivos compilados são disponibilizados na pasta `dist/`.

Para visualizar a distribuição localmente:

```bash
npm run preview
```

### Estrutura do projeto

```text
complexmente-game/
├── index.html
├── legacy.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── README.md
├── src/
│   ├── main.ts
│   ├── engine.ts
│   ├── types.ts
│   ├── economy.ts
│   ├── scenarios.ts
│   ├── evidence.ts
│   ├── contracts.ts
│   ├── crisis.ts
│   ├── dossier.ts
│   ├── team-pdf.ts
│   ├── pdf-writer.mjs
│   ├── pdf-writer.d.mts
│   ├── commitment-pdf.mjs
│   ├── commitment-pdf.d.mts
│   ├── landing.ts
│   ├── sound.ts
│   ├── style.css
│   └── questions/
├── public/
│   └── images/
│       ├── catalog.json
│       └── backgrounds/
├── scripts/
│   └── download-images.mjs
├── docs/
└── dist/                   # Distribuição gerada pelo Vite
```

A versão original permanece na branch `main`.
A versão V2 é mantida na branch `v2`.

---

## 4. Organização das equipes

O jogo permite de duas a quatro equipes.

Cada equipe escolhe um nome e registra os nomes
ou apelidos dos estudantes participantes.

Sugestões:

- Equipe Horizonte.
- Equipe Entropia.
- Equipe Gaia.
- Equipe Incerteza.

Recomenda-se que cada grupo escolha diferentes
porta-vozes ao longo da atividade.

O professor ou mediador controla a partida
em um computador, preferencialmente conectado
a um projetor.

### Configuração da partida

1. Selecionar a quantidade de equipes.
2. Cadastrar os nomes das equipes e dos participantes.
3. Selecionar a etapa ou as etapas educacionais.
4. Definir o tempo das questões.
5. Selecionar os cenários sociocientíficos.
6. Definir a intensidade narrativa, quando disponível.
7. Iniciar a partida.

### Recursos financeiros iniciais

Cada equipe recebe quatro fundos independentes:

| Fundo | Valor inicial |
|---|---:|
| Ambiente | R$ 100.000 |
| Saúde | R$ 100.000 |
| Justiça | R$ 100.000 |
| Confiança | R$ 100.000 |
| **Total** | **R$ 400.000** |

Cada equipe inicia com índice próprio de confiança
pública de 100 pontos, em uma escala de 0 a 100.

O fundo financeiro de Confiança e o índice de confiança
são grandezas distintas dentro da simulação.

Os recursos são compartilhados pelos integrantes da equipe.
Não há orçamento financeiro individual por estudante.

---

## 5. Estrutura do jogo

O ComplexMente possui quatro fases.

Cada equipe realiza duas rodadas na primeira fase,
duas rodadas na segunda fase, um dilema na terceira fase
e uma rodada de crise com dois acontecimentos na fase final.

### Fase 1 - Despertar da Complexidade

As equipes respondem duas questões objetivas de acordo
com as etapas educacionais selecionadas.

Objetivos:

- Reconhecer conceitos fundamentais.
- Identificar relações CTSA.
- Diferenciar risco e incerteza.
- Compreender características de sistemas complexos.
- Interpretar dados, imagens e evidências documentais.

Mecânicas:

- Cronômetro.
- Alternativas de múltipla escolha embaralhadas.
- Feedback científico e financeiro.
- Pontuação e bônus por velocidade.
- Poderes especiais.
- Contratação de serviços após a questão.

### Fase 2 - Território das Incertezas

As equipes enfrentam duas questões avançadas,
precedidas pelo lançamento do Dado da Incerteza.

Os conteúdos envolvem:

- Incerteza epistêmica e incerteza aleatória.
- Previsões climáticas e limitações dos modelos.
- Riscos ambientais, sanitários e tecnológicos.
- Desigualdades sociais.
- Natureza da ciência.
- Interpretação de dados e tomada de decisões.

O dado pode gerar eventos favoráveis ou desfavoráveis,
modificando o orçamento e o índice de confiança da equipe.

Após o evento, os estudantes precisam decidir se investem
na resposta imediata ou preservam recursos para outras crises.

A questão e a contratação de serviços ocorrem na sequência.

### Fase 3 - Dilemas CTSA

Cada equipe enfrenta um dilema sociocientífico.

As equipes precisam selecionar uma decisão e registrar
por escrito os argumentos que fundamentam sua escolha.

Não existe necessariamente uma resposta única.

Cada alternativa apresenta custos, benefícios, limitações
e consequências para diferentes dimensões do território.

O professor pode avaliar a argumentação e atribuir
uma bonificação em pontos, recursos financeiros ou ambos.

Após a decisão, a equipe pode contratar serviços adicionais
para intervir no problema enfrentado.

### Fase Final - Conselho do Futuro

Cada equipe assume o papel de um conselho responsável
pela resposta a uma emergência.

A fase final não possui perguntas objetivas nem apostas.

São apresentados dois acontecimentos críticos consecutivos,
com três alternativas de investimento imediato em cada um.
Também é possível preservar recursos e solicitar apoio externo.

A equipe precisa considerar:

- Os recursos financeiros ainda disponíveis.
- As condições socioambientais acumuladas.
- A proteção da população e dos grupos vulneráveis.
- Os benefícios e limitações de cada intervenção.
- Os riscos que permanecem após a decisão.

As consequências podem envolver perda de vegetação,
adoecimento, insegurança alimentar, interrupção de serviços,
perdas de biodiversidade e situações de emergência humanitária.

No modo avançado, podem ocorrer mortes de pessoas, animais
e personagens da narrativa, sem representação gráfica.
Os estudantes reais nunca são eliminados da atividade.

A classificação é determinada pela pontuação acumulada
nas fases anteriores. A equipe com maior pontuação vence.
Em caso de empate, as equipes compartilham a vitória.

O Conselho do Futuro não atribui pontos por mortes ou perdas.
Sua finalidade é avaliar criticamente as consequências
humanas e socioambientais das decisões.

### Indicadores socioambientais

Os indicadores do território são compartilhados entre as equipes
e permanecem sujeitos aos efeitos das decisões ao longo do jogo.

| Indicador | Valor inicial |
|---|---:|
| Ambiente | 55 |
| Saúde | 60 |
| Justiça | 50 |
| Confiança | 55 |
| Recursos | 65 |

Todos variam entre 0 e 100.

Esses índices não equivalem aos saldos financeiros das equipes,
nem ao índice próprio de confiança pública de cada grupo.

Na transição **O território mudou**, a interface compara
os valores anteriores e posteriores à rodada.

- Verde: aumento do indicador ou ganho financeiro.
- Vermelho: redução do indicador ou saída financeira.
- Cinza: ausência de alteração.

### Banco de cenários sociocientíficos

| Nº | Contexto |
|---:|---|
| 1 | Queimadas no Distrito Federal e qualidade do ar |
| 2 | Amazônia, desmatamento e dinâmica dos rios |
| 3 | Incêndios no Pantanal |
| 4 | Enchentes no Rio Grande do Sul |
| 5 | Seca e segurança hídrica na Caatinga |
| 6 | Saneamento e poluição hídrica na Mata Atlântica |
| 7 | Risco nuclear e cooperação internacional |
| 8 | Combate a incêndios florestais e Prevfogo |
| 9 | Garimpo ilegal, dragas e contaminação hídrica |
| 10 | Pistas clandestinas e proteção da Terra Indígena Yanomami |
| 11 | Pandemia e saúde coletiva |
| 12 | Dengue e vigilância de vetores |
| 13 | Leptospirose após enchentes |
| 14 | Greve de caminhoneiros e desabastecimento |
| 15 | Ferrugem asiática da soja |
| 16 | Conflitos entre facções e proteção civil |
| 17 | Desabastecimento de medicamentos no SUS |
| 18 | Alagamento hospitalar e continuidade assistencial |
| 19 | Sarampo e cobertura vacinal |
| 20 | Influenza aviária e Saúde Única |
| 21 | Mortandade de botos na Amazônia |
| 22 | Desmatamento e fragmentação de habitats |
| 23 | Derramamento de óleo e fauna marinha |
| 24 | Calor extremo e saúde do trabalhador |
| 25 | Vassoura-de-bruxa da mandioca |

### Aleatoriedade dos cenários

O jogo utiliza embaralhamento Fisher-Yates e sorteio
sem reposição para distribuir os cenários selecionados.

Os cenários-base não se repetem entre equipes ou fases
durante uma mesma partida.

| Equipes | Cenários utilizados | Seleção mínima |
|---|---:|---:|
| 2 | 12 | 15 |
| 3 | 18 | 18 |
| 4 | 24 | 24 |

Os 25 cenários estão disponíveis para as quatro fases,
respeitando os filtros de configuração e o sorteio.

### Contratação de serviços

A versão V2 possui 65 serviços associados aos contextos
sociocientíficos, incluindo:

- Apoio aéreo e logístico a brigadas profissionais do Ibama.
- Monitoramento da qualidade do ar e da água.
- Fiscalização institucional e recuperação ambiental.
- Compra de alimentos, medicamentos e água potável.
- Transporte sanitário e assistência a populações desalojadas.
- Recuperação de infraestrutura hospitalar.
- Vigilância epidemiológica e vacinação.
- Diagnóstico fitossanitário e assistência rural.
- Proteção da fauna e recuperação de habitats.
- Apoio social e comunicação científica.

Os fundos são debitados quando uma equipe autoriza um investimento.
Contratações comuns ficam indisponíveis quando o saldo não é suficiente.
Nos dilemas e nas crises, a execução pode ser proporcional à capacidade financeira.

A equipe também pode adiar uma contratação, assumindo
as consequências previstas pelo modelo.

As ações institucionais são representadas em escala didática.
Operações de fiscalização, saúde e resgate competem a
profissionais e autoridades habilitados.

---

## 6. Pontuação

| Evento | Pontuação |
|---|---:|
| Questão correta - Fase 1 | 100 |
| Questão correta - Fase 2 | 260 |
| Dilema CTSA respondido | 140 |
| Bônus por argumentação docente | 60 |
| Bônus por velocidade | Até 40 |
| Resposta incorreta | 0 |
| Conselho do Futuro | Sem pontuação adicional |

Os poderes especiais podem modificar
a pontuação ou as condições da rodada.

O poder de pontos duplos multiplica
somente os pontos-base da pergunta.

### Economia da partida

| Evento | Consequência financeira |
|---|---:|
| Resposta correta | + R$ 8.000 no fundo Confiança |
| Resposta incorreta | - até R$ 5.000 no fundo Confiança |
| Dado da sorte | + R$ 15.000 a R$ 25.000 |
| Dado do azar | - até R$ 12.000 a R$ 24.000 |
| Dilema CTSA | Investimento variável |
| Contratação de serviço | Custo indicado na alternativa |
| Decisão emergencial | Investimento variável |
| Bônus financeiro do professor | + R$ 15.000 no fundo escolhido |

Os saldos financeiros não podem ser negativos.

O índice de confiança próprio da equipe pode aumentar
ou diminuir conforme respostas, eventos e decisões.

A classificação competitiva utiliza a pontuação,
não a quantidade de dinheiro acumulada.

---

## 7. Poderes especiais

Cada equipe possui três poderes.

Cada poder pode ser utilizado apenas
uma vez por partida.

### 2x Pontos

Duplica os pontos-base de uma pergunta correta.

Não duplica os bônus adicionais.

### Reduzir opções

Remove duas alternativas incorretas.

A equipe permanece com duas possibilidades.

### Tempo extra

Adiciona 20 segundos ao cronômetro.

Os poderes estão disponíveis
nas fases 1 e 2.

---

## 8. Dado da Incerteza e desafios argumentativos

Durante a segunda fase, cada equipe lança um dado
de seis faces antes de responder à questão.

Três faces representam acontecimentos favoráveis
e três representam acontecimentos desfavoráveis.

| Face | Evento | Movimentação prevista |
|---:|---|---:|
| 1 | Verba emergencial aprovada | + R$ 15.000 |
| 2 | Investimento institucional recebido | + R$ 20.000 |
| 3 | Vaquinha comunitária bem-sucedida | + R$ 25.000 |
| 4 | Contingenciamento de verba | - R$ 12.000 |
| 5 | Investimento cancelado | - R$ 18.000 |
| 6 | Emenda parlamentar não liberada | - R$ 24.000 |

Cada lançamento possui probabilidade de 50% para sorte
e 50% para azar. Perdas efetivas respeitam o saldo disponível.

Eventos favoráveis acrescentam três pontos ao índice
próprio de confiança; eventos desfavoráveis retiram sete,
respeitando os limites de 0 e 100.

Após o lançamento, a equipe deve decidir como reagir
às novas condições do território.

### Desafios argumentativos

O professor pode promover discussões entre equipes,
solicitando que os grupos comparem interpretações,
questionem evidências e defendam suas decisões.

Na V2, essa contestação é conduzida por mediação oral.
Não há um sistema automatizado de desafios cruzados
ou de transferência de pontos entre equipes.

---

## 9. Avaliação da argumentação

Na terceira fase, o professor pode conceder 60 pontos
adicionais, R$ 15.000 em um fundo, ambas as bonificações
ou nenhuma delas.

O parecer docente pode ser registrado como:

- Fundamentada.
- Parcialmente fundamentada.
- Necessita revisão.

Sugestão de critérios:

### Evidências científicas

A equipe utiliza informações e conceitos
cientificamente fundamentados?

### Reconhecimento de incertezas

A equipe reconhece limites e incertezas
do conhecimento disponível?

### Relações CTSA

A decisão considera dimensões sociais,
tecnológicas e ambientais?

### Consequências

A equipe reconhece benefícios, riscos
e possíveis efeitos indesejados?

### Gestão de recursos

A equipe justifica suas prioridades de investimento
considerando o orçamento e as necessidades da população?

### Argumentação

A justificativa apresenta coerência,
clareza e consistência?

A avaliação é realizada pelo professor.

O jogo não julga automaticamente
a qualidade da argumentação oral.

O parecer e a bonificação são registrados
na cronologia da equipe.

---

## 10. Regras de convivência

1. Respeitar o tempo de cada equipe.
2. Não revelar respostas durante o turno de outro grupo.
3. Alternar os porta-vozes.
4. Justificar as respostas quando solicitado.
5. Respeitar diferentes posicionamentos.
6. Utilizar evidências nas discussões.
7. Reconhecer incertezas e limitações.
8. Participar das decisões coletivas.
9. Respeitar a mediação do professor.
10. Compreender que vencer não é o único objetivo.
11. Respeitar as experiências e os limites dos participantes.
12. Não associar perdas narrativas a estudantes reais.
13. Cooperar na elaboração e apresentação do Dossiê Climático.

---

## 11. Controles e interface

A versão V2 utiliza os botões da interface como
controles principais da partida.

Durante as rodadas:

- Começar rodada.
- Selecionar uma alternativa.
- Pausar ou retomar o cronômetro.
- Passar sem penalidade de pontuação ou financeira na questão.
- Utilizar os poderes especiais disponíveis.
- Lançar o Dado da Incerteza.
- Autorizar ou adiar investimentos.
- Avançar para a próxima rodada.

A opção de passar não impede os efeitos de condições
já acumuladas no território.

Os atalhos de teclado específicos da versão original
não integram o fluxo atual da V2.

### Interface e acessibilidade

- Identificação das equipes e dos estudantes no placar.
- Linha do tempo das quatro fases.
- Contagem regressiva de três segundos após iniciar a rodada.
- Tipografia ampliada para projeção em sala.
- Feedback apresentado abaixo das perguntas.
- Painéis financeiros com setas e cores de movimentação.
- Interface responsiva para diferentes tamanhos de tela.
- Feedback sonoro por meio da Web Audio API.
- Controle para ligar ou desligar o som.
- Carrossel de imagens documentais com intervalo de quatro segundos.
- Navegação manual e pausa do carrossel.
- Respeito à preferência do sistema por movimento reduzido no carrossel.
- Créditos e links para as fontes das imagens.

A apresentação visual utiliza imagens científicas,
fundos temáticos, elementos geométricos e transições.
As imagens de contextos diferentes são identificadas
como registros comparativos quando aplicável.

---

## 12. Dinâmica sugerida para o doutorado

A dinâmica também pode ser adaptada ao Ensino Fundamental,
Ensino Médio, Graduação e formação de professores.

### Abertura - 5 minutos

Apresentação da landing page, das regras e dos indicadores.

Discussão breve:

- O que é complexidade?
- O que significa tomar decisões sob incerteza?
- Toda decisão científica é exclusivamente técnica?

### Fase 1 - 8 minutos

Perguntas conceituais e interpretação de evidências.

O professor pode solicitar justificativas
antes de registrar as respostas.

### Fase 2 - 12 minutos

Questões avançadas e Dado da Incerteza.

A discussão pode explorar diferenças entre:

- Risco.
- Incerteza.
- Ignorância.
- Indeterminação.

### Fase 3 - 12 minutos

Dilemas CTSA.

As equipes apresentam suas decisões,
justificam os critérios adotados e definem investimentos.

### Fase Final - 8 minutos

Conselho do Futuro.

Decisões emergenciais, prioridades de atendimento,
consequências acumuladas e apresentação da classificação.

### Fechamento - 5 minutos

Discussão coletiva sobre os resultados.

Tempo de referência para o jogo e a discussão inicial:
aproximadamente 50 minutos, a ser ampliado conforme o número
de equipes, as contratações e o aprofundamento dos debates.

### Produção colaborativa do Dossiê Climático - 15 a 25 minutos

Após a partida, todas as equipes devem elaborar,
simultaneamente, um Dossiê Climático em papel,
independentemente da classificação final.

O relatório do jogo apresenta os registros em colunas
por equipe, separados por tópicos e fases.

São apresentados:

- Pontuação, acertos e erros.
- Eventos de sorte e azar.
- Investimentos, ganhos, perdas e saldos.
- Cenários e evidências documentais.
- Questões, respostas e argumentos.
- Contratações e decisões emergenciais.
- Consequências socioambientais.

Os estudantes devem registrar cinco tópicos na folha:

1. **Contextualização e evidências:** problemas, territórios,
   dados científicos e fontes consultadas.
2. **Reconstrução cronológica:** acontecimentos, escolhas,
   respostas, incertezas e consequências.
3. **Gestão financeira:** investimentos, ganhos, perdas,
   saldos e justificativas das prioridades.
4. **Análise CTSA:** riscos, desigualdades, confiança,
   vulnerabilidades e relações entre ciência e sociedade.
5. **Proposição de soluções:** intervenções, responsáveis,
   recursos e indicadores para acompanhar resultados.

### Divisão de papéis na apresentação

| Papel | Responsabilidade | Tempo |
|---|---|---:|
| Coordenador | Apresentar a equipe e a problemática central | 2 min |
| Analista de evidências | Explicar dados, fontes e conceitos científicos | 2 min |
| Relator | Reconstruir decisões, eventos e consequências | 2 min |
| Gestor de recursos | Explicar investimentos, ganhos e perdas | 2 min |
| Porta-voz das soluções | Apresentar propostas CTSA e conclusão | 2 min |

Os papéis são sugestões e podem ser redistribuídos pela equipe.
Todos devem contribuir com a folha e participar da fala.

O professor deve baixar o PDF correspondente a cada equipe
e encaminhá-lo aos estudantes como material de apoio.

### Apresentação dos dossiês - até 10 minutos por equipe

O jogo disponibiliza um cronômetro individual para cada grupo,
com opções de iniciar, pausar e reiniciar.

As apresentações começam pela equipe com menor pontuação.
Em caso de empate, utiliza-se a ordem de cadastro.

### Compromisso Climático da Turma - 5 minutos

Ao final das apresentações, o professor conduz uma reflexão coletiva:

**Qual compromisso concreto sua turma assume?**

A turma registra uma ação relacionada à escola ou à comunidade,
conectando os conhecimentos desenvolvidos durante a experiência
com possibilidades reais de intervenção socioambiental.

O tempo total de aplicação é variável. Uma referência para
duas equipes, com o dossiê e as apresentações, é de 90 a 100 minutos.
A proposta pode ser distribuída em mais de um encontro.

---

## 13. Perguntas para discussão final

1. Como distinguir incerteza de desconhecimento completo?

2. A existência de incerteza enfraquece
   necessariamente o conhecimento científico?

3. Como modelos científicos podem auxiliar
   decisões sem garantir previsões perfeitas?

4. Quem se beneficia de determinadas
   escolhas tecnológicas?

5. Quem assume os riscos dessas escolhas?

6. Qual deve ser o papel da participação social
   nas decisões ambientais?

7. Como a educação científica pode contribuir
   para a cidadania em uma sociedade de risco?

8. É possível desenvolver estratégias didáticas
   que valorizem a complexidade sem abandonar
   o rigor científico?

9. Como a distribuição de recursos influencia
   as possibilidades de intervenção em uma crise?

10. Quais grupos permaneceram vulneráveis
    após as decisões da equipe?

11. Quais decisões poderiam ter sido tomadas
    de maneira diferente antes da emergência?

12. Que ações podem ser desenvolvidas na escola
    ou na comunidade a partir dessa experiência?

### Exportação dos Dossiês Climáticos

A versão V2 permite exportar um PDF individual por equipe.

Cada documento reúne apenas os registros do grupo selecionado,
incluindo orientações, divisão de papéis, resumo de desempenho,
gestão financeira, evidências, cronologia e referências.

| Elemento | Formatação |
|---|---|
| Papel | A4 |
| Fonte | Helvetica |
| Títulos e subtítulos | 16 pt, negrito |
| Textos e parágrafos | 14 pt |
| Referências e notas | 12 pt |
| Paginação | Automática |

Os PDFs constituem material de apoio à elaboração em papel,
e não substituem a produção autoral dos estudantes.

Exemplos de arquivos:

```text
complexmente-dossie-equipe-1-horizonte.pdf
complexmente-dossie-equipe-2-entropia.pdf
```

O professor também pode exportar o registro geral em TXT:

```text
complexmente-dossie-climatico.txt
```

### Registro do compromisso coletivo

Na tela de encerramento, a turma registra:

- Compromisso socioambiental assumido.
- Nome da escola.
- Nome do professor.
- Turma.
- Cidade e estado.
- Data da atividade.

O botão **Registrar compromisso (.pdf)** gera o documento
**Dossiê Climático da Escola**, incluindo os temas abordados,
os nomes das equipes e a ação registrada pela turma.

O documento apresenta espaços para responsáveis, prazo,
indicador de acompanhamento e assinaturas em papel.

Exemplo de arquivo:

```text
dossie-climatico-escola-parque-9-ano-a-2026-12-03.pdf
```

A geração dos documentos ocorre localmente no navegador,
sem envio automático dos dados a serviços externos.

---

## 14. Fundamentação teórica

O ComplexMente foi desenvolvido inicialmente a partir
de duas referências principais, ampliando seu referencial
teórico na versão V2.

### Miani et al.

O artigo discute o papel da complexidade
e da incerteza na educação científica
voltada às mudanças climáticas.

A proposta enfatiza a necessidade de
compreender diferentes fontes de incerteza
e promover reflexões interdisciplinares.

No jogo, essas discussões fundamentam
questões sobre:

- Modelos climáticos.
- Sistemas complexos.
- Incerteza epistêmica.
- Incerteza aleatória.
- Cenários futuros.
- Decisões coletivas.

### Christensen

O artigo discute a importância de compreender
o risco na Educação em Ciências.

O trabalho relaciona alfabetização científica,
questões sociocientíficas, confiança,
incerteza e cidadania.

No jogo, essas discussões fundamentam
questões sobre:

- Sociedade de risco.
- Avaliação de riscos.
- Risco absoluto e relativo.
- Princípio da precaução.
- Comunicação científica.
- Participação social.
- Tomada de decisões.

### Referenciais sociológicos e epistemológicos da V2

| Autor(es) | Contribuição à proposta |
|---|---|
| Ulrich Beck | Sociedade de risco e distribuição desigual dos riscos |
| Anthony Giddens | Modernidade, confiança e sistemas peritos |
| Mary Douglas e Aaron Wildavsky | Dimensões socioculturais da percepção dos riscos |
| Edgar Morin | Pensamento complexo, interdependência e incerteza |
| Bruno Latour | Relações sociotécnicas e articulações entre natureza e sociedade |
| Hélène Joffe | Representações sociais, comunicação e percepção do risco |
| Sheila Jasanoff | Tecnologias da humildade, vulnerabilidade, participação e aprendizagem |

Esses referenciais orientam a construção de situações
nas quais as decisões não podem ser compreendidas
exclusivamente por critérios técnicos ou econômicos.

### Aprendizagem baseada em jogos e CTSA

A proposta integra elementos de competição, colaboração,
interpretação de evidências, resolução de problemas,
argumentação e reflexão posterior à experiência.

A pontuação constitui uma dimensão da atividade,
mas não substitui a avaliação qualitativa das aprendizagens.

O Dossiê Climático permite retomar as decisões, discutir
os limites da simulação e elaborar propostas contextualizadas.

### Elaboração de itens e Teoria de Resposta ao Item (TRI)

Na versão V2, 153 itens do banco anterior foram revisados
com critérios de elaboração de questões objetivas compatíveis
com orientações do Inep.

A revisão considerou:

- Plausibilidade dos distratores.
- Paralelismo sintático.
- Extensão comparável das alternativas.
- Redução de pistas involuntárias do gabarito.
- Embaralhamento das alternativas.
- Adequação aos conteúdos e níveis educacionais.

Na auditoria editorial registrada durante o desenvolvimento,
o gabarito era a única alternativa mais longa em 143 dos 153
itens anteriores. Após a revisão, esse número caiu para 29.

A expansão posterior acrescentou 90 registros, correspondentes
a 45 enunciados distintos, com compartilhamento de itens entre
níveis e fases. O banco totaliza 243 registros.

O Modelo Logístico de Três Parâmetros da TRI considera:

- Discriminação do item (a).
- Dificuldade do item (b).
- Probabilidade de acerto casual (c).
- Proficiência do respondente (theta).

A revisão editorial não constitui calibração psicométrica.
Não foram estimados parâmetros da TRI nem produzidas
escalas de proficiência a partir das pontuações do jogo.

A calibração exigiria aplicação piloto padronizada,
respostas individuais e análises estatísticas de validade.

### Articulação com a BNCC

A proposta pode contribuir para atividades relacionadas
às habilidades abaixo, conforme o planejamento docente:

| Etapa | Habilidade | Articulação proposta |
|---|---|---|
| Ensino Fundamental | EF07CI08 | Alterações ambientais e impactos nos ecossistemas |
| Ensino Fundamental | EF07CI13 | Efeito estufa e ações humanas |
| Ensino Médio | EM13CNT203 | Consequências de intervenções nos ecossistemas |
| Ensino Médio | EM13CNT302 | Comunicação de análises e participação em debates |
| Ensino Médio | EM13CNT304 | Análise de controvérsias e argumentação ética |

Na Graduação e na formação de professores, a proposta pode
explorar análise de evidências, epistemologia, governança,
justiça ambiental e práticas de Educação em Ciências.

---

## 15. Referências

### Referências principais

MIANI, Lorenzo; BITSAKI, Chara;
METAXAS, Ioannis; STAVROU, Dimitris;
LEVRINI, Olivia.

Embracing Complexity and Uncertainties
to Deal with Climate Change Challenges:
An Interdisciplinary Module for
Preservice Teacher Education.

Science & Education, 2025.

https://doi.org/10.1007/s11191-025-00658-9

CHRISTENSEN, Clare.

Risk and school science education.

Studies in Science Education, 2009.

https://doi.org/10.1080/03057260903142293

### Referenciais complementares

Os referenciais utilizados na documentação e nos cenários
incluem Beck (2011), Giddens (1991), Douglas e Wildavsky (2012),
Morin (2015), Latour (2009), Joffe (2003) e Jasanoff (2003).

Consulte a [fundamentação CTSA do projeto](docs/CTSA-v2.md)
para as relações entre esses autores e as mecânicas do jogo.

### Documentos educacionais

BRASIL. Ministério da Educação.

Base Nacional Comum Curricular.

https://downloadbncc.mec.gov.br/

INEP. Guia de elaboração e revisão de itens.

https://download.inep.gov.br/outras_acoes/bni/guia/guia_elaboracao.pdf

INEP. Entenda a sua nota do Enem: guia do participante.

https://download.inep.gov.br/publicacoes/institucionais/avaliacoes_e_exames_da_educacao_basica/entenda_a_sua_nota_do_enem_guia_do_participante.pdf

### Fontes documentais e científicas dos cenários

O jogo incorpora evidências, publicações institucionais,
matérias jornalísticas e imagens científicas relacionadas
aos problemas abordados.

Entre as instituições e fontes utilizadas estão:

- [NASA Earth Observatory](https://science.nasa.gov/earth/earth-observatory/).
- [NOAA](https://www.noaa.gov/).
- [ANA - Monitor de Secas](https://monitordesecas.ana.gov.br/).
- [MapBiomas](https://brasil.mapbiomas.org/).
- [INPE](https://www.gov.br/inpe/pt-br).
- [Ibama](https://www.gov.br/ibama/pt-br).
- [ICMBio](https://www.gov.br/icmbio/pt-br).
- [Polícia Federal](https://www.gov.br/pf/pt-br).
- [Casa Civil](https://www.gov.br/casacivil/pt-br).
- [Ministério da Saúde](https://www.gov.br/saude/pt-br).
- [Anvisa](https://www.gov.br/anvisa/pt-br).
- [IBGE](https://www.ibge.gov.br/).
- [Embrapa](https://www.embrapa.br/).
- [Instituto Mamirauá](https://mamiraua.org.br/).
- [UNICEF](https://www.unicef.org/brazil/).
- [G1](https://g1.globo.com/).
- [CNN Brasil](https://www.cnnbrasil.com.br/).
- [Wikimedia Commons](https://commons.wikimedia.org/).

As referências específicas, créditos, datas e endereços
originais são associados aos respectivos cenários e imagens.

### Documentação do projeto

- [Fundamentação CTSA](docs/CTSA-v2.md).
- [Evidências documentais](docs/EVIDENCIAS-v2.1.md).
- [Cenários do Ibama](docs/IBAMA-v2.2.md).
- [Economia e Dossiê Climático](docs/ECONOMIA-DOSSIE-v2.2.md).
- [Revisão de itens e TRI](docs/TRI-v2.3.md).
- [Conselho do Futuro](docs/CONSELHO-v2.4.md).
- [Ampliação dos cenários e fontes](docs/CENARIOS-v2.5.md).
- [Exportação individual de PDF](docs/PDF-v2.6.md).
- [Compromisso climático da turma](docs/COMPROMISSO-v2.7.md).
- [Catálogo de imagens](public/images/catalog.json).
- [Catálogo de imagens de fundo](public/images/backgrounds/catalog.json).

---

## 16. Limitações da simulação

Os cenários dos dilemas e as crises são construções didáticas
inspiradas em acontecimentos e evidências documentais.

As narrativas, pontuações, valores financeiros e indicadores
não representam avaliações quantitativas de políticas públicas reais,
preços de contratações públicas ou estimativas científicas de impacto.

A mesma decisão pode produzir consequências
diferentes conforme o contexto.

Os indicadores simplificam relações complexas
para estimular o debate.

Eles não substituem estudos científicos,
avaliações de impacto ou análises de risco.

### Validação educacional

A proposta necessita de estudos de aplicação e validação
para avaliar suas contribuições à aprendizagem,
à argumentação, à tomada de decisões e ao engajamento.

Os itens objetivos não estão calibrados psicometricamente.
Os registros coletivos e a pontuação competitiva não devem
ser interpretados como medidas individuais de proficiência.

### Mediação e intensidade narrativa

O modo avançado pode apresentar perdas humanas e animais,
adoecimento e situações emergenciais por meio de textos.

As perdas fatais na narrativa são opcionais, dependem da
configuração e não são habilitadas quando o Ensino Fundamental
está selecionado. O professor pode reduzir a intensidade narrativa
durante o Conselho do Futuro.

Recomenda-se considerar a faixa etária, o contexto da turma
e a possibilidade de experiências traumáticas anteriores,
oferecendo pausas, mediação e reflexão coletiva.

Mesmo quando um representante da narrativa é afastado ou morre,
a equipe continua participando da atividade.

### Fontes documentais e direitos de uso

As imagens são acompanhadas de créditos e referências.
Registros comparativos não devem ser interpretados
como fotografias do acontecimento narrado.

A disponibilidade das imagens e dos links depende
das instituições responsáveis pelos acervos.

A inclusão no catálogo não garante que todas as imagens
estejam disponíveis localmente ou licenciadas para redistribuição.
Devem ser respeitadas as condições de uso de cada fonte.

### Privacidade e registros

Os nomes dos estudantes, argumentos, decisões e informações
institucionais são mantidos na sessão local do navegador.

O professor deve utilizar nomes ou apelidos adequados ao
contexto educacional, compartilhar os arquivos apenas com
os destinatários autorizados e observar as regras institucionais
de proteção de dados.

Não há sincronização entre dispositivos ou envio automático
dos documentos a um servidor. Recomenda-se exportar os registros
antes de recarregar a página ou iniciar uma nova partida.

---

## 17. Créditos

ComplexMente - Jogo de Decisões e Conexões CTSA.

V2 - Territórios do Futuro.

Idealização e desenvolvimento: Lucas Ferreira (UnB/PPGEduC).

Programa de Pós-Graduação em Educação em Ciências.
Universidade de Brasília - UnB.

2026.
