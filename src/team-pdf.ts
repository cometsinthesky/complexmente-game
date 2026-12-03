import {createPdf,type PdfBlock} from './pdf-writer.mjs';
import {funds,money,total,type Account,type Entry} from './economy';
import {labels,phases,type Team} from './types';
import {prompts,roles,roleAssignee} from './dossier';
import {scenarios} from './scenarios';
import {evidence} from './evidence';

export function teamPdfBlocks(teams:Team[],accounts:Account[],entries:Entry[],index:number):PdfBlock[]{
 const t=teams[index],a=accounts[index];if(!t||!a)throw Error('Equipe não encontrada.');
 const r=entries.filter(x=>x.team===index).sort((a,b)=>a.n-b.n);
 const blocks:PdfBlock[]=[];
 const title=(text:string)=>blocks.push({kind:'title',text});
 const body=(text:string)=>blocks.push({kind:'body',text});
 const source=(text:string)=>blocks.push({kind:'source',text});
 const sum=(k:'received'|'invested'|'lost')=>r.reduce((s,x)=>s+x[k],0);
 title('COMPLEXMENTE 2.7 - DOSSIÊ CLIMÁTICO');
 title('Equipe '+(index+1)+' - '+t.name);
 body('Integrantes: '+(a.students.join(', ')||'Não informados')+'.');
 source('Material de apoio à atividade CTSA | Registros da simulação educacional. As fontes documentais são distintas dos acontecimentos e valores da partida.');
 title('1. Orientações para elaboração do dossiê');
 body('Em equipe, consultem os registros a seguir e escrevam as respostas em uma folha de papel. Identifiquem os integrantes, distribuam as responsabilidades, discutam as decisões tomadas e preparem uma apresentação de até 10 minutos. Todos devem participar.');
 const guides=[
 'Quais problemas e territórios vocês enfrentaram? Quais dados e fontes ajudam a explicá-los?',
 'O que ocorreu em cada fase? Registrem escolhas, acertos, erros, eventos de sorte e azar, crises e consequências.',
 'Quanto a equipe recebeu, investiu e perdeu? Justifiquem as prioridades e os saldos finais.',
 'Quem foi protegido? Quem permaneceu vulnerável? Relacionem ciência, tecnologia, sociedade, ambiente e incertezas.',
 'Quais decisões vocês manteriam ou mudariam? Proponham soluções, responsáveis, recursos e indicadores de acompanhamento.'
 ];
 prompts.forEach((p,j)=>{title((j+1)+'. '+p);body(guides[j]);});
 title('2. Divisão de papéis na apresentação');
 roles.forEach((role,j)=>body(role[0]+' ('+role[2]+') - '+roleAssignee(a.students,j)+'. '+role[1]));
 body('Os papéis podem ser redistribuídos. Tempo total: até 10 minutos.');
 title('3. Resumo do desempenho');
 body('Pontuação final: '+t.score+' pontos. Respostas corretas: '+r.filter(x=>x.correct===true).length+'. Respostas incorretas: '+r.filter(x=>x.correct===false).length+'. Sem resposta: '+r.filter(x=>x.kind==='Sem resposta').length+'.');
 body('Dado da Incerteza: '+r.filter(x=>x.kind==='Sorte').length+' eventos de sorte e '+r.filter(x=>x.kind==='Azar').length+' de azar.');
 title('4. Gestão financeira e confiança');
 body('Orçamento inicial: R$ 400.000. Recebido: '+money(sum('received'))+'. Investido: '+money(sum('invested'))+'. Perdido: '+money(sum('lost'))+'.');
 for(const k of funds)body(labels[k]+': saldo final de '+money(a.wallet[k])+'.');
 body('Saldo total: '+money(total(a.wallet))+'. Índice de confiança da equipe: '+a.trust+'/100.');
 title('5. Cenários, temas e evidências');
 const encountered=[...new Set(r.map(x=>x.scenario))];
 for(const name of encountered){const s=scenarios.find(x=>x.title===name);const themes=[...new Set(r.filter(x=>x.scenario===name).map(x=>x.theme))];title(name);body('Tema: '+themes.join('; ')+'.');if(s){body('Contexto: '+s.region+' | '+s.biome+'.');body('Evidência documental: '+s.fact);source('Fonte principal: '+s.source);source('Referencial: '+s.theory+'.');}}
 if(!encountered.length)body('Não há cenários registrados.');
 title('6. Cronologia da equipe por fase');
 phases.forEach((p,j)=>{title('Fase '+(j+1)+' - '+p);const phaseEntries=r.filter(x=>x.phase===j);if(!phaseEntries.length)body('Sem registros nesta fase.');for(const x of phaseEntries){title('Registro '+x.n+' | Rodada '+(x.round+1)+' | '+x.kind);body('Cenário: '+x.scenario+'. Tema: '+x.theme+'.');if(x.question)body('Questão: '+x.question);if(x.answer)body('Resposta ou decisão da equipe: '+x.answer);if(x.correct!==undefined)body('Resultado: '+(x.correct?'correta':'incorreta')+'.');if(x.argument)body('Argumento da equipe: '+x.argument);body('Consequências: '+x.detail);body('Pontos: '+x.points+'. Confiança após o evento: '+x.trust+'/100.');body('Recebido: '+money(x.received)+'. Investido: '+money(x.invested)+'. Perdido: '+money(x.lost)+'.');for(const k of funds)if(x.delta[k])body(labels[k]+': '+(x.delta[k]>0?'+':'-')+money(Math.abs(x.delta[k]))+' | Saldo: '+money(x.balance[k])+'.');if(x.source)source('Referência do registro: '+x.source);}});
 title('7. Referências documentais');
 const cited=new Set<string>();for(const name of encountered){const s=scenarios.find(x=>x.title===name);if(!s)continue;for(const [org,label,date,url,summary] of evidence[s.id]??[]){if(cited.has(url))continue;cited.add(url);source(org+'. '+label+'. '+date+'. Disponível em: '+url+'.');source(summary);}if(!cited.has(s.source)){cited.add(s.source);source(s.source);}}
 for(const x of r)if(x.source&&!cited.has(x.source)){cited.add(x.source);source(x.source);}
 if(!cited.size)source('Sem referências registradas.');
 title('8. Conferência antes da apresentação');
 body('Confiram se a folha contém os cinco tópicos, os nomes da equipe, as fontes e a proposta de solução. Cada integrante deve contribuir e respeitar o tempo de apresentação.');
 return blocks;
}
export function teamPdf(teams:Team[],accounts:Account[],entries:Entry[],index:number){return createPdf(teamPdfBlocks(teams,accounts,entries,index));}
export function teamPdfFilename(name:string,index:number){const safe=name.normalize('NFD').replace(/\p{M}/gu,'').replace(/[^a-zA-Z0-9]+/g,'-').replace(/^-+|-+$/g,'').toLowerCase().slice(0,60);return 'complexmente-dossie-equipe-'+(index+1)+(safe?'-'+safe:'')+'.pdf';}
