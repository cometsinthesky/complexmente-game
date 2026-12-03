export interface CommitmentData {school:string;teacher:string;className:string;cityState:string;date:string;pledge:string}
export interface CommitmentSummary {teams:string[];themes:string[]}
export function localDateISO(now?:Date):string;
export function formatActivityDate(value:string):string;
export function commitmentBlocks(input:CommitmentData,summary:CommitmentSummary):import('./pdf-writer.mjs').PdfBlock[];
export function commitmentPdf(input:CommitmentData,summary:CommitmentSummary):string;
export function commitmentFilename(school:string,className:string,date:string):string;
