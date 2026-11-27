export const ENDPOINT='https://slop-detector-ashy.vercel.app/api/evaluate';
export const ORIGIN='https://slop-detector-ashy.vercel.app/*';
export const KEYS=['senso','onesta_culturale','interesse','tenuta_nel_tempo'];
export function buildMessage(content,refs,intent,provenance){
 const m='CONTENUTO DA VALUTARE:\n'+content+'\n\nPROFILO PERSONALE (JSON):\n'+JSON.stringify({riferimenti:refs},null,2)+'\n\nINTENTO IMMEDIATO: '+(intent||'non dichiarato')+'\n\n(Provenienza dichiarata da chi valuta: '+(provenance||'non specificata')+'; non deve influenzare il punteggio.)';
 if(m.length>20000)throw Error('LIMIT');return m;
}
export function parseResult(data){
 const block=data?.content?.find(b=>b.type==='text');
 if(typeof block?.text!=='string')throw Error('INVALID');
 const fence=String.fromCharCode(96).repeat(3);
 let raw=block.text.trim();
 if(raw.startsWith(fence))raw=raw.slice(3).replace(/^json\s*/i,'');
 if(raw.endsWith(fence))raw=raw.slice(0,-3);
 let r;try{r=JSON.parse(raw)}catch{throw Error('INVALID')}
 const valid=n=>typeof n==='number'&&Number.isFinite(n)&&n>=1&&n<=5;
 if(!r||!valid(r.punteggio_finale)||!valid(r.media_pesata)||typeof r.sintesi!=='string'||!KEYS.every(k=>valid(r.criteri?.[k]?.punteggio)&&typeof r.criteri[k].motivazione==='string'))throw Error('INVALID');
 return r;
}
export function mockResult(lang,contextual=false){
 const en=lang==='en', c=(p,it,eng)=>({punteggio:p,motivazione:en?eng:it});
 return {gate_nocivita:{scattato:false,motivazione:null},collegamento:{presente:contextual,descrizione:en?'Illustrative connection.':'Collegamento illustrativo.'},criteri:{senso:c(4,'Esempio di coerenza.','Example coherence.'),onesta_culturale:{...c(2,'Esempio sulle fonti.','Example sources.'),veridicita:2,originalita:2},interesse:c(3,'Esempio di rilevanza.','Example relevance.'),tenuta_nel_tempo:c(3,'Esempio di durata.','Example lasting value.')},elemento_distintivo:null,utilita:{direzione:'neutro',motivazione:en?'Illustrative usefulness.':'Utilità illustrativa.'},media_pesata:3,punteggio_finale:3,passaggi_deboli:[],sintesi:en?'Simulated result. No AI analysis was performed.':'Risultato simulato. Nessuna analisi IA effettuata.'};
}
