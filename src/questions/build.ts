import type {Level,Question} from '../types';
import {scenarios} from '../scenarios';
type Spec=[string,string,string,string,string];
export function build(level:Level,specs:Record<string,[Spec,Spec,Spec]>):Question[]{return scenarios.flatMap(s=>(specs[s.id]??[]).map((a,i)=>({id:level+'-'+s.id+'-'+i,scenario:s.id,level,phase:([0,1,3] as const)[i],prompt:a[0],options:[a[1],a[2],a[3],a[4]],correct:0,explanation:a[1]+' - '+s.concept,reference:s.theory+' • '+s.source})));}