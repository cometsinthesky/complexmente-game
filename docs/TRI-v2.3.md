# Elaboração e revisão de itens — ComplexMente v2.3
Os 153 itens objetivos receberam quatro alternativas revisadas, com gabarito preservado, paralelismo sintático, extensão comparável, distratores vinculados a erros conceituais ou interpretativos e embaralhamento pelo motor existente. Os 10 dilemas CTSA são decisões abertas, sem gabarito psicométrico.
## Limites da TRI
Modelo logístico de três parâmetros: P(X=1|θ)=c+(1-c)/(1+exp[-a(θ-b)]). a = discriminação; b = dificuldade; c = probabilidade de acerto casual. A revisão editorial não estima parâmetros. Não atribuir valores arbitrários nem converter pontuação competitiva em proficiência. A calibração demanda aplicação piloto individual, matriz de habilidades por etapa, revisão de especialistas, análise de distratores, dimensionalidade, independência local, ajuste e funcionamento diferencial. Respostas coletivas, poderes e tempo não equivalem a respostas individuais padronizadas.
## Referências
INEP. Guia de elaboração e revisão de itens. https://download.inep.gov.br/outras_acoes/bni/guia/guia_elaboracao.pdf
INEP. Entenda a sua nota do Enem: guia do participante. https://download.inep.gov.br/publicacoes/institucionais/avaliacoes_e_exames_da_educacao_basica/entenda_a_sua_nota_do_enem_guia_do_participante.pdf
## Implementação
Os módulos revision-* substituem as alternativas no carregamento, mantendo IDs, fontes, enunciados e feedback. O gabarito interno é o primeiro, depois embaralhado. Revisão por especialistas e validação em aplicação ainda necessárias.

## Auditoria editorial de extensão
Nos 153 itens anteriores, 143 tinham gabarito estritamente mais longo que todos os distratores. Na versão revisada: 29 de 153. Mediana da diferença entre a alternativa maior e a menor: 27 → 7 caracteres. A métrica de extensão é um indicador editorial, não discriminação psicométrica. O registro JSON inclui ID do item, ordem exibida, escolha, tempo restante e uso de poderes de auxílio. Esses dados de grupo não são suficientes para estimar a TRI individual.