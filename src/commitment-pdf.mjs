import {createPdf} from './pdf-writer.mjs';

export function localDateISO(now=new Date()){
 return [now.getFullYear(),String(now.getMonth()+1).padStart(2,'0'),String(now.getDate()).padStart(2,'0')].join('-');
}
export function formatActivityDate(value){
 const match=/^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
 if(!match)throw Error('Informe uma data válida.');
 const y=Number(match[1]),m=Number(match[2]),d=Number(match[3]);
 const date=new Date(0);date.setFullYear(y,m-1,d);date.setHours(12,0,0,0);
 if(y<1||date.getFullYear()!==y||date.getMonth()!==m-1||date.getDate()!==d)throw Error('Informe uma data válida.');
 return new Intl.DateTimeFormat('pt-BR',{day:'numeric',month:'long',year:'numeric'}).format(date);
}
export function commitmentBlocks(input,summary){
 const data=Object.fromEntries(['school','teacher','className','cityState','date','pledge'].map(k=>[k,String(input[k]??'').trim()]));
 const missing=[['pledge','Compromisso da turma'],['school','Nome da escola'],['teacher','Nome do professor'],['className','Turma'],['cityState','Cidade e estado'],['date','Data']].filter(([key])=>!data[key]);
 if(missing.length)throw Error('Preencha: '+missing.map(([,label])=>label).join(', ')+'.');
 const date=formatActivityDate(data.date);
 const blocks=[];
 const title=text=>blocks.push({kind:'title',text});
 const body=text=>blocks.push({kind:'body',text});
 const source=text=>blocks.push({kind:'source',text});
 title('DOSSIÊ CLIMÁTICO DA '+data.school.toLocaleUpperCase('pt-BR'));
 title('Compromisso coletivo da turma');
 body('Escola: '+data.school);
 body('Professor(a): '+data.teacher);
 body('Turma: '+data.className);
 body('Local: '+data.cityState);
 body('Data: '+date);
 title('1. Contextualização');
 body('Após a experiência pedagógica ComplexMente, a turma discutiu situações de risco, decisões coletivas, investimentos e consequências na perspectiva Ciência, Tecnologia, Sociedade e Ambiente (CTSA). Este documento registra a ação que a turma assume em sua escola ou comunidade.');
 if(summary.teams.length)body('Equipes participantes: '+summary.teams.join('; ')+'.');
 if(summary.themes.length){title('2. Temas trabalhados');body(summary.themes.join('; ')+'.');}
 title((summary.themes.length?'3':'2')+'. Compromisso assumido pela turma');
 body(data.pledge);
 title((summary.themes.length?'4':'3')+'. Acompanhamento do compromisso');
 body('Sugestão para a turma e o professor: definir responsáveis, prazo de execução e uma forma de acompanhar os resultados da ação registrada.');
 body('Responsáveis: ____________________________________');
 body('Prazo: ___________________________________________');
 body('Indicador de acompanhamento: _____________________');
 body(data.cityState+', '+date+'.');
 body('Professor(a): _____________________________________');
 body('Representante(s) da turma: _________________________');
 source('ComplexMente | Registro coletivo da atividade pedagógica CTSA. Os acontecimentos da partida são parte de uma simulação educacional. Este documento registra o compromisso informado pela turma, sem certificar sua execução.');
 return blocks;
}
export function commitmentPdf(input,summary){return createPdf(commitmentBlocks(input,summary));}
export function commitmentFilename(school,className,date){
 const safe=s=>String(s).normalize('NFD').replace(/\p{M}/gu,'').replace(/[^a-zA-Z0-9]+/g,'-').replace(/^-+|-+$/g,'').toLowerCase().slice(0,70);
 return 'dossie-climatico-'+(safe(school)||'escola')+'-'+(safe(className)||'turma')+'-'+(safe(date)||'data')+'.pdf';
}
