import type {Impact} from './types';
export const funds=['ambiente','saude','justica','confianca'] as const;
export type Fund=typeof funds[number];export type Wallet=Record<Fund,number>;
export type Entry={n:number;team:number;phase:number;round:number;theme:string;scenario:string;kind:string;detail:string;correct?:boolean;question?:string;itemId?:string;optionOrder?:string[];selectedIndex?:number;remainingSeconds?:number;usedDouble?:boolean;usedHint?:boolean;answer?:string;argument?:string;source?:string;points:number;received:number;invested:number;lost:number;delta:Wallet;balance:Wallet;trust:number};
export type Account={students:string[];wallet:Wallet;trust:number;dossier:string[]};
export const zero=():Wallet=>({ambiente:0,saude:0,justica:0,confianca:0});
export const createAccount=(students:string[]):Account=>({students,wallet:{ambiente:100000,saude:100000,justica:100000,confianca:100000},trust:100,dossier:['','','','','']});
export const money=(n:number)=>new Intl.NumberFormat('pt-BR',{style:'currency',currency:'BRL',maximumFractionDigits:0}).format(n);
export const total=(w:Wallet)=>funds.reduce((sum,k)=>sum+w[k],0);
export const cost=(effect:Impact):Wallet=>{const w=zero();for(const k of funds)if((effect[k]??0)>0)w[k]=Math.round(effect[k]!*1200);if(!total(w))w.ambiente=5000;return w;};
export function transact(a:Account,w:Wallet){const d=zero();for(const k of funds){const before=a.wallet[k];a.wallet[k]=Math.max(0,before+w[k]);d[k]=a.wallet[k]-before;}return d;}
export function finance(a:Account,requested:Wallet){const ratio=Math.min(1,...funds.filter(k=>requested[k]>0).map(k=>a.wallet[k]/requested[k]));const payable=zero();for(const k of funds)payable[k]=-Math.round(requested[k]*ratio);return {ratio,delta:transact(a,payable)};}
export function trust(a:Account,n:number){a.trust=Math.max(0,Math.min(100,a.trust+n));}
