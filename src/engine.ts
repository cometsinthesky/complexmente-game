import {metrics,type Impact,type Metric,type Team} from './types';
export const initialWorld=():Record<Metric,number>=>({ambiente:55,saude:60,justica:50,confianca:55,recursos:65});
export const clamp=(n:number)=>Math.max(0,Math.min(100,n));
export function shuffle<T>(a:readonly T[]):T[]{const b=[...a];for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]];}return b;}
export function apply(world:Record<Metric,number>,effect:Impact){const changes:Impact={};for(const k of metrics){const before=world[k];world[k]=clamp(before+(effect[k]??0));if(world[k]!==before)changes[k]=world[k]-before;}return changes;}
export function risk(world:Record<Metric,number>,team:Team,intense:boolean):string{if(world.saude<=20&&team.status==='ativo'){team.status=intense?'falecido':'afastado';return intense?'Na ficção, '+team.character+' não sobreviveu às condições acumuladas. A equipe continua como conselho comunitário.':'A personagem foi afastada para receber atendimento; a equipe continua representando a comunidade.';}return '';}
export function dice(){return Math.floor(Math.random()*6)+1;}