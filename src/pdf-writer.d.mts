export type PdfBlock = {kind:'title'|'body'|'source'; text:string};
export function createPdf(blocks:PdfBlock[]):string;
