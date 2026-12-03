import type {Impact} from './types';import {zero,type Fund,type Wallet} from './economy';
export type Service={name:string;description:string;cost:Wallet;effect:Impact;defer:string};
const service=(name:string,description:string,fund:Fund,amount:number,effect:Impact,defer:string,other?:[Fund,number]):Service=>{const cost=zero();cost[fund]=amount;if(other)cost[other[0]]=other[1];return {name,description,cost,effect,defer};};
export const services:Record<string,Service[]> = {
df:[service('Monitoramento da qualidade do ar','Estações móveis e comunicação de alertas.', 'ambiente',12000,{ambiente:5,saude:7,confianca:3},'A exposição continua pouco documentada.'),service('Apoio a escolas e unidades de saúde','Transporte, proteção de pessoas vulneráveis e atendimento.', 'saude',18000,{saude:10,justica:5},'A rede de saúde permanece sob pressão.')],
amazonia:[service('Monitoramento e restauração da floresta','Contratação de equipe técnica e viveiros comunitários.', 'ambiente',22000,{ambiente:12,justica:4},'A restauração é adiada.'),service('Consulta e apoio a comunidades','Escuta, transporte e alternativas de renda.', 'justica',16000,{justica:10,confianca:6},'Comunidades ficam sem apoio adicional.')],
pantanal:[service('Apoio aéreo a brigadas profissionais','Cofinanciamento de apoio aéreo do órgão responsável, sem operação pelos estudantes.', 'ambiente',28000,{ambiente:13,saude:4},'A capacidade de resposta fica limitada.'),service('Atendimento à fauna e abrigos','Apoio a profissionais e acolhimento de moradores.', 'saude',18000,{saude:8,ambiente:5,justica:4},'Parte da assistência é adiada.')],
pampa:[service('Compra de mantimentos e água','Município adquire kits de alimentação e higiene para famílias desalojadas.', 'saude',16000,{saude:11,justica:7},'Famílias aguardam assistência.'),service('Abrigos e transporte acessível','Contratação de transporte e espaços temporários com acessibilidade.', 'justica',24000,{saude:7,justica:12,confianca:4},'A capacidade de acolhimento permanece limitada.')],
caatinga:[service('Abastecimento emergencial de água','Compra de água potável com controle sanitário e distribuição equitativa.', 'saude',18000,{saude:12,justica:6},'A população segue com abastecimento instável.'),service('Reparo de cisternas e captação','Contratação de manutenção e armazenamento de chuva.', 'ambiente',22000,{ambiente:9,saude:6,confianca:4},'Perdas na infraestrutura continuam.')],
atlantica:[service('Análises da água e vigilância sanitária','Laboratório e monitoramento dos pontos mais vulneráveis.', 'saude',14000,{saude:8,confianca:5},'A origem e extensão da contaminação seguem incertas.'),service('Saneamento por etapas','Apoio a reparos e tratamento com critérios públicos.', 'ambiente',28000,{ambiente:13,saude:6,justica:4},'O tratamento é adiado.')],
nuclear:[service('Comunicação pública e verificação','Equipe de comunicação civil e verificação de informações oficiais.', 'confianca',10000,{confianca:10,saude:3},'A desinformação permanece.'),service('Continuidade de serviços essenciais','Apoio civil a serviços sanitários e assistência.', 'saude',24000,{saude:10,justica:7},'A capacidade de atendimento fica limitada.')],
prevfogo:[service('Apoio de helicóptero ao Ibama','Cofinanciamento de disponibilidade aérea e logística de brigadas habilitadas; decisão institucional.', 'ambiente',30000,{ambiente:14,saude:5,confianca:3},'O apoio aéreo adicional não é contratado.'),service('Mantimentos e atendimento às comunidades','Compra municipal de água, alimentos e assistência sanitária.', 'saude',18000,{saude:12,justica:8},'Famílias permanecem sem reforço de assistência.')],
dragas:[service('Fiscalização institucional e monitoramento do rio','Apoio logístico legal e análises ambientais por profissionais.', 'ambiente',24000,{ambiente:12,confianca:5},'O monitoramento adicional é adiado.'),service('Exames e alternativas de renda','Apoio a saúde e projetos comunitários.', 'saude',18000,{saude:10,justica:8},'A assistência permanece insuficiente.',['justica',8000])],
pistas:[service('Proteção territorial e restauração','Apoio institucional a recuperação ambiental e monitoramento, com consulta.', 'ambiente',26000,{ambiente:12,justica:6},'A restauração adicional é adiada.'),service('Assistência sanitária indígena','Apoio a serviços de saúde e consulta comunitária.', 'saude',20000,{saude:11,justica:8,confianca:5},'A assistência adicional é adiada.',['justica',6000])]
};
const additional:Record<string,string[]>={
  "pandemia": [
    "Adequação de ventilação em espaços coletivos",
    "Reforço de equipes de saúde e prevenção",
    "Apoio a famílias sem renda durante afastamentos"
  ],
  "dengue": [
    "Mutirão profissional de controle de criadouros",
    "Ampliação da vigilância e assistência clínica",
    "Apoio sanitário aos bairros mais vulneráveis"
  ],
  "lepto": [
    "Saneamento e limpeza por equipes habilitadas",
    "Atendimento e vigilância epidemiológica",
    "Água potável e proteção a famílias desalojadas"
  ],
  "greve": [
    "Redução de perdas e logística de abastecimento local",
    "Garantia de insumos e transporte para saúde",
    "Mediação e distribuição equitativa de alimentos"
  ],
  "soja": [
    "Diagnóstico fitossanitário e extensão rural",
    "Proteção alimentar e assistência a famílias",
    "Apoio técnico e crédito a pequenos produtores"
  ],
  "violencia": [
    "Continuidade de água, energia e serviços públicos",
    "Assistência psicossocial e atendimento civil",
    "Proteção social, educação e apoio às famílias"
  ],
  "sus": [
    "Armazenamento e logística de insumos",
    "Compras regulares e continuidade assistencial",
    "Transparência e apoio ao acesso dos pacientes"
  ],
  "hospital": [
    "Recuperação de energia e infraestrutura hospitalar",
    "Transporte sanitário e leitos de retaguarda",
    "Acolhimento e acesso a serviços para famílias"
  ],
  "sarampo": [
    "Melhoria de ventilação e infraestrutura de atendimento",
    "Ações de vacinação e vigilância por equipes de saúde",
    "Comunicação e transporte para grupos com menor acesso"
  ],
  "aviaria": [
    "Vigilância veterinária e proteção ambiental",
    "Proteção de trabalhadores e vigilância de saúde",
    "Apoio econômico e informação aos produtores"
  ],
  "botos": [
    "Monitoramento do lago e proteção da fauna",
    "Apoio veterinário e pesquisa de qualidade hídrica",
    "Assistência às comunidades que dependem do lago"
  ],
  "desmata": [
    "Monitoramento e recuperação de corredores ecológicos",
    "Proteção da água e apoio à fauna",
    "Alternativas econômicas e participação comunitária"
  ],
  "oleo": [
    "Limpeza especializada e proteção da fauna",
    "Vigilância de saúde e segurança alimentar",
    "Apoio a pescadores e trabalhadores afetados"
  ],
  "calor": [
    "Sombreamento, água e infraestrutura térmica",
    "Atendimento e proteção à saúde do trabalhador",
    "Apoio a famílias sem acesso a proteção térmica"
  ],
  "mandioca": [
    "Diagnóstico especializado e assistência fitossanitária",
    "Garantia de alimentação às famílias afetadas",
    "Apoio técnico e renda para agricultores familiares"
  ]
};
for(const [id,n] of Object.entries(additional)){services[id]=[service(n[0],'Apoio técnico e institucional para reduzir riscos.','ambiente',22000,{ambiente:12,saude:4,confianca:3},'A resposta preventiva fica limitada.'),service(n[1],'Reforço de serviços essenciais e atendimento por profissionais.','saude',18000,{saude:12,justica:4},'A assistência permanece sob pressão.'),service(n[2],'Proteção social e acesso equitativo a recursos.','justica',16000,{justica:11,confianca:5,saude:3},'Parte da população continua sem apoio adicional.')];}
