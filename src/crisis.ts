import type {Impact} from './types';import {zero,type Wallet,type Fund} from './economy';
export type CrisisAction={name:string;cost:Wallet;effect:Impact;benefit:string;tradeoff:string;protection:number};
export type CrisisStage={title:string;story:string;pressure:Impact;actions:CrisisAction[]};
const cases:Record<string,string[]> = {
  "df": [
    "A fumaça fechou a escola",
    "A unidade de saúde está lotada. Uma professora e familiares de moradores precisam de atendimento; outro bairro continua exposto.",
    "Reduzir a exposição ao fogo e à fumaça",
    "Atendimento respiratório e transporte sanitário",
    "Abrigos com ar protegido e apoio a famílias",
    "O vento mudou. Uma nova comunidade pede ajuda; as equipes de saúde já estão sobrecarregadas."
  ],
  "amazonia": [
    "A floresta e o rio estão em colapso",
    "A comunidade perde acesso à água e ao transporte. Famílias de trabalhadores e agentes comunitários aguardam socorro.",
    "Proteger nascentes e apoiar contenção ambiental",
    "Atendimento e abastecimento emergencial",
    "Transporte e apoio às comunidades isoladas",
    "O nível do rio cai novamente. O abastecimento chega a menos comunidades que o previsto."
  ],
  "pantanal": [
    "O fogo se aproxima das moradias",
    "Brigadistas e moradores estão exaustos; uma família não conseguiu sair da região e a fauna está ameaçada.",
    "Reforço de apoio aéreo e brigadas habilitadas",
    "Transporte sanitário e atendimento de emergência",
    "Abrigos e evacuação assistida das famílias",
    "A frente de fogo mudou e há novos pedidos de assistência. O conselho recebe um alerta sobre equipes expostas."
  ],
  "pampa": [
    "A água voltou a subir",
    "Famílias estão desalojadas, um abrigo perdeu energia e moradores com mobilidade reduzida precisam de ajuda.",
    "Apoiar drenagem emergencial e proteção ambiental",
    "Transporte sanitário, medicamentos e alimentos",
    "Abrigos e retirada assistida de moradores",
    "Uma nova chuva interrompe o abastecimento. Uma equipe de apoio e parentes de moradores aguardam atendimento."
  ],
  "caatinga": [
    "A última reserva acabou",
    "A água potável está acabando; a unidade de saúde recebe pessoas desidratadas e famílias do campo perdem seus meios de subsistência.",
    "Reparo emergencial de sistemas de abastecimento",
    "Água potável e assistência sanitária",
    "Distribuição equitativa e apoio às famílias rurais",
    "O calor aumenta e parte da água disponível não atende aos critérios sanitários. Novas famílias pedem ajuda."
  ],
  "atlantica": [
    "A água já não é segura",
    "Moradores relatam adoecimento, a escola suspendeu atividades e famílias sem outra fonte de água pedem proteção.",
    "Contenção da contaminação e saneamento emergencial",
    "Água segura, exames e atendimento de saúde",
    "Abastecimento prioritário em bairros vulneráveis",
    "Novos resultados de monitoramento ampliam a área de preocupação. Uma unidade de saúde pede reforço."
  ],
  "nuclear": [
    "O conselho recebe um alerta de crise",
    "A tensão internacional interrompe serviços e abastecimento. Boatos aumentam o medo; famílias dependem de serviços públicos.",
    "Continuidade ambiental de água e saneamento",
    "Assistência civil e continuidade de saúde",
    "Abrigos, proteção social e acesso a serviços",
    "A desinformação agrava a crise. Serviços essenciais estão sob pressão e familiares de moradores aguardam apoio."
  ],
  "prevfogo": [
    "O incêndio ameaça a comunidade",
    "O Ibama e as brigadas solicitam apoio institucional; moradores e profissionais enfrentam fumaça intensa e uma família aguarda transporte.",
    "Apoio aéreo e logístico às brigadas do Ibama",
    "Atendimento respiratório, mantimentos e transporte",
    "Abrigos e assistência a comunidades isoladas",
    "As condições pioraram. Um novo pedido de resgate chega enquanto o orçamento já está comprometido."
  ],
  "dragas": [
    "O rio e a saúde estão em risco",
    "Moradores relatam problemas de saúde; comunidades dependem do pescado e agentes públicos precisam de apoio para monitoramento e recuperação.",
    "Monitoramento ambiental e apoio à fiscalização legal",
    "Exames, água potável e atendimento de saúde",
    "Segurança alimentar e alternativas de renda",
    "A vigilância identifica uma nova área que precisa de avaliação. Famílias solicitam assistência urgente."
  ],
  "pistas": [
    "Uma comunidade pede proteção imediata",
    "Representantes indígenas solicitam assistência sanitária e proteção territorial; profissionais de saúde e famílias dependem do acesso aos serviços.",
    "Apoio institucional à proteção e restauração territorial",
    "Atendimento sanitário e transporte de pacientes",
    "Consulta, mantimentos e proteção social",
    "Novas demandas de saúde chegam ao conselho. A comunidade pede que as ações respeitem sua autonomia."
  ]
};
Object.assign(cases,{
  "pandemia": [
    "O hospital está no limite",
    "A escola recebe notícias de um surto respiratório. Leitos estão ocupados, famílias precisam trabalhar e a rede de saúde pede apoio.",
    "Adequação de ventilação em espaços coletivos",
    "Reforço de equipes de saúde e prevenção",
    "Apoio a famílias sem renda durante afastamentos",
    "Novas internações pressionam a rede; uma família do bairro solicita atendimento."
  ],
  "dengue": [
    "O bairro está adoecendo",
    "A unidade de saúde recebe pessoas com febre. Quintais acumulam recipientes com água e moradores temem perder dias de trabalho.",
    "Mutirão profissional de controle de criadouros",
    "Ampliação da vigilância e assistência clínica",
    "Apoio sanitário aos bairros mais vulneráveis",
    "A procura por atendimento aumenta enquanto bairros sem saneamento pedem apoio."
  ],
  "lepto": [
    "A água baixou, a doença chegou",
    "Famílias voltam para casas inundadas. Pessoas adoecem depois do contato com água contaminada; a unidade de saúde está sobrecarregada.",
    "Saneamento e limpeza por equipes habilitadas",
    "Atendimento e vigilância epidemiológica",
    "Água potável e proteção a famílias desalojadas",
    "Chegam novos pacientes com sintomas após a enchente. Moradores sem água segura pedem ajuda."
  ],
  "greve": [
    "A cidade ficou sem abastecimento",
    "Os estoques de alimentos e combustível diminuem. Caminhoneiros reivindicam melhores condições; pacientes dependem de transporte e mantimentos.",
    "Redução de perdas e logística de abastecimento local",
    "Garantia de insumos e transporte para saúde",
    "Mediação e distribuição equitativa de alimentos",
    "A entrega de insumos hospitalares atrasa e alimentos perecíveis começam a se perder."
  ],
  "soja": [
    "As folhas começaram a morrer",
    "Agricultores observam lesões e temem perder a colheita. Pequenos produtores não dispõem dos mesmos recursos das grandes propriedades.",
    "Diagnóstico fitossanitário e extensão rural",
    "Proteção alimentar e assistência a famílias",
    "Apoio técnico e crédito a pequenos produtores",
    "A doença aparece em novas propriedades. Famílias temem perder renda e o município precisa revisar o apoio."
  ],
  "violencia": [
    "As escolas ficaram silenciosas",
    "Aulas são interrompidas por conflitos armados. Famílias e profissionais de saúde têm dificuldade de acessar serviços. O conselho atua apenas na proteção civil.",
    "Continuidade de água, energia e serviços públicos",
    "Assistência psicossocial e atendimento civil",
    "Proteção social, educação e apoio às famílias",
    "O atendimento de uma unidade de saúde foi interrompido; famílias pedem acolhimento e continuidade escolar."
  ],
  "sus": [
    "A farmácia pública está vazia",
    "Pessoas que dependem de tratamento contínuo voltam sem seus medicamentos. A equipe tem de priorizar compras e transparência sem prometer estoques inexistentes.",
    "Armazenamento e logística de insumos",
    "Compras regulares e continuidade assistencial",
    "Transparência e apoio ao acesso dos pacientes",
    "Uma entrega prevista foi cancelada. A equipe clínica pede continuidade segura de tratamentos prioritários."
  ],
  "hospital": [
    "O hospital foi inundado",
    "O hospital do território perde energia e parte da capacidade de atendimento. Profissionais precisam organizar transferências assistidas e garantir cuidado aos pacientes.",
    "Recuperação de energia e infraestrutura hospitalar",
    "Transporte sanitário e leitos de retaguarda",
    "Acolhimento e acesso a serviços para famílias",
    "Novas chuvas comprometem o abastecimento; pacientes aguardam transferência por equipes habilitadas."
  ],
  "sarampo": [
    "Uma escola recebe um alerta",
    "Uma escola recebe orientação da vigilância. Famílias têm dúvidas sobre vacinação e algumas pessoas enfrentam dificuldades para chegar à unidade de saúde.",
    "Melhoria de ventilação e infraestrutura de atendimento",
    "Ações de vacinação e vigilância por equipes de saúde",
    "Comunicação e transporte para grupos com menor acesso",
    "A investigação identifica novas pessoas que precisam de orientação e acesso aos serviços."
  ],
  "aviaria": [
    "A granja recebeu uma interdição",
    "Aves adoecem e a autoridade veterinária assume o controle sanitário. Trabalhadores temem perder renda e a comunidade exige informação.",
    "Vigilância veterinária e proteção ambiental",
    "Proteção de trabalhadores e vigilância de saúde",
    "Apoio econômico e informação aos produtores",
    "A vigilância solicita reforço e produtores afetados pedem apoio. Aves morreram e a renda de famílias está ameaçada."
  ],
  "botos": [
    "O lago está perdendo vida",
    "Moradores observam animais mortos no lago. Pesquisadores precisam de apoio para monitorar temperatura, qualidade da água e animais sobreviventes.",
    "Monitoramento do lago e proteção da fauna",
    "Apoio veterinário e pesquisa de qualidade hídrica",
    "Assistência às comunidades que dependem do lago",
    "O lago continua aquecendo. A equipe científica confirma novas perdas de fauna e pede recursos de monitoramento."
  ],
  "desmata": [
    "A floresta virou uma clareira",
    "Uma comunidade observa a perda de vegetação e habitats. Há propostas de emprego, mas também risco ao abastecimento e à fauna.",
    "Monitoramento e recuperação de corredores ecológicos",
    "Proteção da água e apoio à fauna",
    "Alternativas econômicas e participação comunitária",
    "Novas áreas de vegetação foram suprimidas; a perda de habitat pressiona a biodiversidade e famílias tradicionais."
  ],
  "oleo": [
    "A maré trouxe óleo",
    "Pescadores encontram manchas de óleo e animais afetados. A pesca e o turismo sofrem perdas; a resposta cabe a equipes especializadas.",
    "Limpeza especializada e proteção da fauna",
    "Vigilância de saúde e segurança alimentar",
    "Apoio a pescadores e trabalhadores afetados",
    "Novas manchas atingem áreas de reprodução; equipes ambientais registram perdas de fauna e comunidades pedem assistência."
  ],
  "calor": [
    "A cidade não esfria",
    "Trabalhadores ao ar livre, idosos e estudantes enfrentam temperaturas elevadas. Algumas famílias não têm acesso a ambientes frescos.",
    "Sombreamento, água e infraestrutura térmica",
    "Atendimento e proteção à saúde do trabalhador",
    "Apoio a famílias sem acesso a proteção térmica",
    "As noites continuam quentes. Uma unidade de saúde relata agravamento de casos associados ao calor."
  ],
  "mandioca": [
    "A lavoura parou de crescer",
    "Famílias que dependem da mandioca observam crescimento anormal das plantas. A comunidade teme perder alimento e renda.",
    "Diagnóstico especializado e assistência fitossanitária",
    "Garantia de alimentação às famílias afetadas",
    "Apoio técnico e renda para agricultores familiares",
    "Mais propriedades relatam sintomas. O conselho precisa apoiar diagnóstico e segurança alimentar."
  ]
});
function action(name:string,fund:Fund,amount:number,effect:Impact,benefit:string,tradeoff:string,protection:number,extra?:[Fund,number]):CrisisAction{const cost=zero();cost[fund]=amount;if(extra)cost[extra[0]]=extra[1];return {name,cost,effect,benefit,tradeoff,protection};}
export function crisisStage(id:string,step:number):CrisisStage{const c=cases[id]??cases.df;if(step===0)return {title:c[0],story:c[1],pressure:{ambiente:-9,saude:-13,justica:-7,confianca:-6,recursos:-5},actions:[
action(c[2],'ambiente',32000,{ambiente:16,saude:5,justica:-5,confianca:3,recursos:-7},'A ameaça ambiental é contida em parte.','O atendimento das famílias permanece insuficiente.',8),
action(c[3],'saude',36000,{ambiente:-6,saude:17,justica:4,confianca:3,recursos:-8},'A assistência prioritária protege pessoas em risco.','A origem do problema continua pressionando o território.',20),
action(c[4],'justica',28000,{ambiente:-5,saude:10,justica:15,confianca:5,recursos:-7},'O acesso ao socorro fica mais equitativo.','A resposta ambiental e sanitária especializada fica incompleta.',14,['confianca',10000])
]};return {title:'O segundo chamado',story:c[5],pressure:{ambiente:-6,saude:-11,justica:-6,confianca:-5,recursos:-4},actions:[
action('Reforçar '+c[3].toLocaleLowerCase('pt-BR'),'saude',28000,{saude:18,justica:4,ambiente:-5,confianca:4,recursos:-6},'A assistência chega às pessoas mais expostas.','Outros serviços perdem capacidade de resposta.',22),
action('Mobilizar rede comunitária e proteção social','justica',24000,{saude:9,justica:14,confianca:8,ambiente:-3,recursos:-5},'A rede de apoio alcança famílias antes excluídas.','A assistência especializada permanece limitada.',14,['confianca',8000]),
action('Estabilizar a infraestrutura e a resposta ambiental','ambiente',26000,{ambiente:15,saude:5,justica:-5,confianca:3,recursos:-6},'A infraestrutura recebe apoio para reduzir novos danos.','Parte dos pedidos urgentes de saúde permanece sem atendimento.',8)
]};}
export function emergencyOutcome(health:number,justice:number,trust:number,protection:number,ratio:number,step:number,advanced:boolean,character:string,active:boolean){const severity=Math.max(0,Math.round(75-health*.45-justice*.20-trust*.10-protection*ratio));let text='Os serviços conseguiram estabilizar a situação. A comunidade ainda precisa de acompanhamento.';let death=false;if(severity>=22)text='Há pessoas que continuam sem assistência suficiente. A rede de proteção enfrenta uma situação crítica.';if(severity>=32)text=advanced?(step===0?'O conselho recebe a confirmação de mortes entre moradores da comunidade. Famílias estão de luto.':'Uma família perde um ente querido enquanto aguardava atendimento. A comunidade exige revisão das prioridades.'):'Pessoas precisaram de atendimento intensivo e famílias foram afastadas das áreas de risco.';if(severity>=43&&step===1&&active){death=advanced;text+=' '+(advanced?'O representante '+character+', integrante da equipe de resposta na história, não sobreviveu à emergência.':'O representante '+character+' foi afastado para receber atendimento.');}return {severity,text,death,removed:severity>=43&&step===1&&active};}

export function territoryOutcome(id:string,environment:number,health:number,justice:number,step:number,advanced:boolean):string{
const fauna=['pantanal','prevfogo','botos','aviaria','oleo','amazonia','desmata','dragas','pistas'];
const water=['lepto','pampa','hospital','atlantica','caatinga'];
const disease=['pandemia','dengue','sarampo','sus','hospital','lepto','calor'];
const crop=['soja','mandioca','greve'];
const messages:string[]=[];
if(environment<=35&&fauna.includes(id))messages.push(advanced&&environment<=22?'O boletim confirma mortes de animais; a equipe científica registra perda de biodiversidade e pede proteção das populações sobreviventes.':'A equipe ambiental registra animais sob risco e perda de qualidade do habitat.');
if(environment<=35&&['amazonia','desmata','pistas','pantanal','prevfogo'].includes(id))messages.push('Novas áreas de vegetação foram perdidas. O corredor ecológico ficou fragmentado e a recuperação exigirá recursos durante anos.');
if(health<=35&&water.includes(id))messages.push('A vigilância registra adoecimentos após o contato com água contaminada; famílias precisam de água potável e assistência profissional.');
if(health<=30&&disease.includes(id))messages.push(advanced&&health<=18?'O serviço de saúde comunica mortes entre pacientes atendidos durante a crise. A comunidade solicita apoio às famílias enlutadas.':'O atendimento intensivo aumenta e pacientes precisam de encaminhamento.');
if(justice<=35&&crop.includes(id))messages.push('Famílias perderam renda e parte da produção ou dos alimentos disponíveis. A insegurança alimentar aumenta.');
if(id==='violencia'&&justice<=30)messages.push('A comunidade relata interrupção prolongada das aulas e dos serviços de saúde. A prioridade continua sendo proteção civil e acolhimento.');
return messages.join(' ');
}
