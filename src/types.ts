export type Level='fundamental'|'medio'|'graduacao';
export type Metric='ambiente'|'saude'|'justica'|'confianca'|'recursos';
export type Impact=Partial<Record<Metric,number>>;
export interface Choice {text:string; effect:Impact; feedback:string}
export interface Scenario {id:string; title:string; region:string; biome:string; theme:string; fact:string; source:string; narrative:string; role:string; choices:Choice[]; image?:string; theory:string; concept:string; event:string}
export interface Question {id:string; scenario:string; level:Level; phase:0|1|3; prompt:string; options:string[]; correct:number; explanation:string; reference:string}
export interface Team {name:string; score:number; powers:{double:boolean;hint:boolean;time:boolean}; character:string; status:'ativo'|'afastado'|'falecido'}
export const metrics:Metric[]=['ambiente','saude','justica','confianca','recursos'];
export const labels:Record<Metric,string>={ambiente:'Ambiente',saude:'Saúde',justica:'Justiça',confianca:'Confiança',recursos:'Recursos'};
export const levels:Record<Level,string>={fundamental:'Ensino Fundamental • anos finais',medio:'Ensino Médio',graduacao:'Graduação'};
export const phases=['Despertar da Complexidade','Território das Incertezas','Dilemas CTSA','Conselho do Futuro'];