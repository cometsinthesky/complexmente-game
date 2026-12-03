# ComplexMente 2.7 - Compromisso climático da turma

Na tela de encerramento, informe o compromisso coletivo, escola, professor, turma, cidade/estado e data da atividade. Registrar compromisso gera um PDF A4 identificado com a escola e a turma, temas abordados e campos opcionais de acompanhamento e assinatura em papel. A data é preenchida com a data local do navegador e pode ser alterada. Os dados são mantidos somente durante a sessão; os PDFs individuais por equipe da versão 2.6 permanecem disponíveis. Consulte [documentação](docs/COMPROMISSO-v2.7.md).

# ComplexMente 2.6 - Dossiê Climático por equipe em PDF

Na tela final, exporte um roteiro em PDF por equipe, identificado pelo nome cadastrado. PDF A4 pesquisável com títulos 16 pt, texto 14 pt e referências 12 pt, paginação automática, divisão de papéis, resumo de desempenho e finanças, evidências, cronologia e referências. Os arquivos contêm apenas registros da equipe selecionada. A exportação geral TXT continua disponível como opção secundária. Geração local no navegador, sem dependências adicionais. Consulte [documentação da exportação](docs/PDF-v2.6.md).

# ComplexMente 2.5 - Territórios em crise

25 cenários-base, sorteio sem reposição para toda a partida (15/18/24 selecionados no mínimo conforme 2/3/4 equipes), 243 registros de questões, 65 serviços, 50 alertas de crise e 36 imagens catalogadas. Dossiê em papel com papéis sugeridos e exportação TXT. Consulte [fontes e critérios](docs/CENARIOS-v2.5.md). A engine central permanece inalterada. Build e navegador ainda não validados.

# ComplexMente 2.4 - Conselho do Futuro

Fase final sem quiz e sem apostas; dois alertas de crise por equipe com investimento, impactos e consequências persistentes. Os itens antes usados na fase final continuam no banco e podem aparecer na fase 2. Carrossel documental de 4 segundos, controles manuais e pausa; relatório em colunas por equipe; dossiê em papel. As fontes são reais e os acontecimentos da partida são simulação educacional. Consulte docs/CONSELHO-v2.4.md.

# ComplexMente 2.3 - Contratos e consequências

Identificação dos participantes, texto ampliado, feedback sem retorno ao topo, contagem de três segundos, contratação de serviços com fundos e consequências persistentes. Custos fictícios, sem instruções operacionais de fiscalização. 153 itens objetivos com alternativas revisadas; veja [fundamentação e auditoria TRI](docs/TRI-v2.3.md). 20 serviços contextuais para contratação em 10 cenários; as escolhas são registradas no Dossiê Climático. A engine central é preservada.

# ComplexMente 2.2 - Economia climática e Dossiê Climático

153 questões, 10 cenários, quatro fundos por equipe, confiança, participantes, eventos financeiros, cronologia, avaliação docente, dossiês e apresentações de 10 minutos. Consulte [economia e dossiê](docs/ECONOMIA-DOSSIE-v2.2.md) e [novas fontes](docs/IBAMA-v2.2.md). Imagens oficiais novas são referências remotas. Build e testes de navegador pendentes.

# ComplexMente 2.1 - Territórios do Futuro

## Atualização experimental
- Landing page e regras recuperadas da versão original; regras ajustadas às mecânicas atuais.
- 126 questões objetivas (42 por etapa); 7 dilemas preservados; motor `src/engine.ts` inalterado.
- 11 registros científicos catalogados, 6 usados como fundos; download de resolução de até 2560 px conforme disponibilidade da fonte.
- Dossiês reais, galeria, transições, laboratório de consequências entre rodadas e feedback sonoro sintetizado.
- Fontes e metodologia: [docs/EVIDENCIAS-v2.1.md](docs/EVIDENCIAS-v2.1.md) e [docs/CTSA-v2.md](docs/CTSA-v2.md).

```bash
npm install
npm run images
npm run dev
npm run build
```
As fotos não estão embutidas no commit: `npm run images` baixa os arquivos em `public/images/` e `public/images/backgrounds/`. Há fallback remoto. Requer internet; revise os termos e a resolução efetiva. Compilação e browser ainda não testados no ambiente do autor desta atualização.

# ComplexMente 2.0 - Territórios do Futuro

Versão experimental em TypeScript. Para executar: `npm install`, `npm run images`, `npm run dev`. Para validar tipos e gerar distribuição: `npm run build`. Build e testes de navegador ainda não verificados. Consulte [guia CTSA](docs/CTSA-v2.md). O download de imagens depende da disponibilidade das URLs e da revisão dos créditos. A versão original permanece em main.

## Documentação histórica da versão 1

As regras abaixo referem-se à versão anterior.

# ComplexMente

## Jogo de Decisões e Conexões entre Ciência, Tecnologia, Sociedade e Ambiente (CTSA)

## [Jogue o ComplexMente Game agora!](https://cometsinthesky.github.io/complexmente-game/)  

**ComplexMente** é um jogo educativo interativo desenvolvido
em HTML5, CSS3 e JavaScript.

O projeto aborda complexidade, incerteza, risco,
mudanças climáticas e tomada de decisões sociocientíficas.

O jogo foi idealizado para uma dinâmica de grupo no contexto
do Programa de Pós-Graduação em Educação em Ciências
(PPGEduc) da Universidade de Brasília (UnB).

**Desenvolvimento:** Lucas Ferreira  
**Instituição:** Universidade de Brasília - UnB  
**Ano:** 2026

---

## 1. Objetivo

Promover discussões críticas sobre:

- Complexidade dos sistemas naturais e sociais.
- Incertezas no conhecimento científico.
- Riscos associados ao desenvolvimento tecnológico.
- Mudanças climáticas e futuros possíveis.
- Alfabetização científica para a cidadania.
- Relações entre Ciência, Tecnologia, Sociedade e Ambiente.
- Tomada de decisões baseada em evidências.
- Justiça ambiental e desigualdades sociais.
- Argumentação e participação coletiva.

O jogo não pretende apresentar todas as questões
contemporâneas como problemas de resposta única.

A proposta é reconhecer que situações sociocientíficas
podem envolver conhecimentos científicos,
valores, interesses, riscos e diferentes consequências.

---

## 2. Requisitos

O jogo não necessita de instalação de dependências.

Tecnologias utilizadas:

- HTML5
- CSS3
- JavaScript
- Canvas API
- Web Audio API

Navegadores recomendados:

- Google Chrome
- Microsoft Edge
- Mozilla Firefox

O jogo funciona localmente, sem conexão com a internet.

Os links para os artigos científicos exigem internet.

---

## 3. Instalação

Crie uma pasta chamada:

complexmente-game

Adicione os arquivos:

- index.html
- style.css
- perguntas.js
- app.js
- README.md

Abra a pasta no Visual Studio Code.

Para iniciar o jogo, abra o arquivo index.html
em seu navegador.

Também é possível utilizar a extensão Live Server
do Visual Studio Code.

---

## 4. Organização das equipes

O jogo permite de duas a quatro equipes.

Cada equipe escolhe um nome.

Sugestões:

- Equipe Horizonte
- Equipe Entropia
- Equipe Gaia
- Equipe Incerteza

Recomenda-se que cada grupo escolha diferentes
porta-vozes ao longo da atividade.

O professor ou mediador controla a partida
em um computador, preferencialmente conectado
a um projetor.

---

## 5. Estrutura do jogo

O ComplexMente possui quatro fases.

### Fase 1 - Despertar da Complexidade

As equipes respondem perguntas fáceis e médias.

Cada equipe responde:

- Uma questão fácil.
- Uma questão média.

Objetivos:

- Reconhecer conceitos fundamentais.
- Identificar relações CTSA.
- Diferenciar risco e incerteza.
- Compreender características de sistemas complexos.

Mecânicas:

- Cronômetro.
- Alternativas de múltipla escolha.
- Feedback.
- Pontuação.
- Bônus por velocidade.
- Poderes especiais.

### Fase 2 - Território das Incertezas

As equipes enfrentam perguntas complexas.

Cada equipe responde duas questões.

Os conteúdos envolvem:

- Incerteza epistêmica.
- Incerteza aleatória.
- Previsões climáticas.
- Risco absoluto e relativo.
- Limitações dos modelos.
- Desigualdades sociais.
- Tomada de decisões.
- Natureza da ciência.

Nesta fase aparecem cartas de risco.

As cartas podem:

- Reduzir o tempo disponível.
- Aumentar o tempo disponível.
- Oferecer bônus de pontuação.

As equipes também podem participar
de desafios cruzados.

### Fase 3 - Dilemas CTSA

Cada equipe enfrenta um dilema.

Os cenários podem abordar:

- Transição energética.
- Justiça ambiental.
- Enchentes e adaptação climática.
- Inteligência artificial.
- Tecnologias e saúde.
- Riscos socioambientais.

As equipes precisam selecionar uma decisão
e defender seus argumentos.

Não existe necessariamente uma resposta única.

Cada alternativa apresenta consequências simuladas.

As decisões alteram três indicadores:

1. Clima.
2. Justiça.
3. Confiança.

Os indicadores começam em 50 pontos.

Seus valores representam apenas
uma simulação didática simplificada.

Não são estimativas científicas de impacto.

### Fase Final - Conselho do Futuro

Cada equipe responde uma pergunta final.

Antes da resposta, a equipe poderá apostar:

- 0 pontos.
- 100 pontos.
- 200 pontos.

A pontuação funciona assim:

Acerto:

300 pontos + valor apostado.

Erro:

Perda do valor apostado.

A equipe com a maior pontuação
ao final vence o ComplexMente.

Em caso de empate, as equipes
compartilham a vitória.

---

## 6. Pontuação

| Evento | Pontuação |
|---|---:|
| Pergunta fácil | 100 |
| Pergunta média | 170 |
| Pergunta complexa | 260 |
| Dilema CTSA respondido | 140 |
| Bônus por argumentação | 60 |
| Desafio cruzado válido | 60 |
| Questão final correta | 300 |
| Bônus por velocidade | Até 40 |
| Bônus de sequência | Até 80 |
| Carta de risco favorável | 30 ou 40 |

Os poderes especiais podem modificar
a pontuação ou as condições da rodada.

O poder de pontos duplos multiplica
somente os pontos-base da pergunta.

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

## 8. Desafios cruzados

Quando uma equipe responde incorretamente
nas fases 1 ou 2, outra equipe pode ser desafiada.

Procedimento:

1. A equipe original responde incorretamente.
2. O gabarito permanece oculto.
3. O professor seleciona a equipe desafiante.
4. A equipe apresenta uma justificativa.
5. O professor avalia a consistência do argumento.
6. Uma justificativa válida pode receber 60 pontos.
7. O gabarito e a explicação são revelados.

O bônus deve ser concedido
antes da revelação da resposta.

A avaliação depende do mediador.

---

## 9. Avaliação da argumentação

Na terceira fase, o professor pode
conceder 60 pontos adicionais.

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

### Argumentação

A justificativa apresenta coerência,
clareza e consistência?

A avaliação é realizada pelo professor.

O jogo não julga automaticamente
a qualidade da argumentação oral.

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

---

## 11. Controles do teclado

Durante as perguntas:

1 - Selecionar alternativa A.

2 - Selecionar alternativa B.

3 - Selecionar alternativa C.

4 - Selecionar alternativa D.

Espaço - Pausar ou retomar o cronômetro.

N - Avançar para a próxima rodada,
após a conclusão da questão.

Os botões na interface também podem
ser utilizados normalmente.

---

## 12. Dinâmica sugerida para o doutorado

### Abertura - 5 minutos

Apresentação da landing page.

Discussão breve:

- O que é complexidade?
- O que significa tomar decisões sob incerteza?
- Toda decisão científica é exclusivamente técnica?

### Fase 1 - 8 minutos

Perguntas conceituais.

O professor pode solicitar justificativas
antes de registrar as respostas.

### Fase 2 - 12 minutos

Questões avançadas e desafios cruzados.

A discussão pode explorar diferenças entre:

- Risco.
- Incerteza.
- Ignorância.
- Indeterminação.

### Fase 3 - 12 minutos

Dilemas CTSA.

As equipes apresentam suas decisões
e justificam os critérios adotados.

### Fase Final - 8 minutos

Conselho do Futuro.

Apostas, perguntas decisivas
e apresentação do ranking.

### Fechamento - 5 minutos

Discussão coletiva sobre os resultados.

Tempo total sugerido:

Aproximadamente 50 minutos.

A duração depende do número de equipes
e do aprofundamento das discussões.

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

---

## 14. Fundamentação teórica

O ComplexMente utiliza duas referências principais.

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

---

## 15. Referências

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

---

## 16. Limitações da simulação

Os cenários dos dilemas são construções didáticas.

As pontuações associadas às decisões
não representam avaliações quantitativas
de políticas públicas reais.

A mesma decisão pode produzir consequências
diferentes conforme o contexto.

Os indicadores simplificam relações complexas
para estimular o debate.

Eles não substituem estudos científicos,
avaliações de impacto ou análises de risco.

---

## 17. Créditos

ComplexMente - Jogo de Decisões e Conexões CTSA.

Idealização e desenvolvimento: Lucas Ferreira (UnB/PPGEduC).

Programa de Pós-Graduação em Educação em Ciências.
Universidade de Brasília - UnB.

2026.
