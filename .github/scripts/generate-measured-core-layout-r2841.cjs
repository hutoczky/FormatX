'use strict';
const fs=require('node:fs'),crypto=require('node:crypto'),{chromium}=require('playwright');
const source=fs.readFileSync(process.argv[2],'utf8');
const selected=JSON.parse(fs.readFileSync(process.argv[4],'utf8'));
(async()=>{const browser=await chromium.launch({executablePath:process.env.CHROME_BIN,headless:true,args:['--no-sandbox','--disable-dev-shm-usage']});try{
const page=await browser.newPage();const css=await page.evaluate(({source,selected})=>{
 const sheet=new CSSStyleSheet();sheet.replaceSync(source);const wanted=new Set(selected);
 const keep=/^(--|all$|display$|position$|box-sizing$|inset|top$|right$|bottom$|left$|width$|height$|min-|max-|inline-size$|block-size$|margin|padding|border($|-)|flex|grid|gap$|row-gap$|column-gap$|align-|justify-|place-|float$|clear$|font($|-)|line-height$|letter-spacing$|word-spacing$|text-(align|transform|wrap|indent|rendering|orientation|overflow|size-adjust)|white-space|overflow|word-break$|word-wrap$|hyphens$|writing-mode$|vertical-align$|columns?$|column-|content$|visibility$|transform($|-)|translate$|rotate$|scale$|contain($|-)|content-visibility$|aspect-ratio$|list-style|object-fit$|object-position$|scrollbar-|scroll-margin|scroll-padding|zoom$|-webkit-(line-clamp|box-orient|font-smoothing|text-size-adjust|text-stroke))/;
 function walk(rules){
  let out='';
  for(const rule of rules){
   if(rule.selectorText&&rule.style&&rule.constructor.name==='CSSStyleRule'){
    const selector=rule.selectorText, rootRule=selector.split(',').some(s=>/^(?:html(?:(?:[.][\w-]+|\[[^\]]+\]|:root)*)(?: body(?:\.[\w-]+)?)?|body(?:\.[\w-]+)?|:root|\*)$/.test(s.trim()));const relevant=wanted.has(selector)||rootRule||/::?(before|after)/.test(selector)&&wanted.has(selector.replace(/::?(before|after)/g,''));
    // CSSOM enumerates longhands, but var()-dependent shorthands have empty longhand values.
    // Parse the browser's canonical declaration block at top-level semicolons, preserving
    // exact shorthand tokens, function/string contents and !important.
    const decls=[];let start=0,quote='',depth=0,escaped=false;const text=rule.style.cssText;
    for(let i=0;i<=text.length;i++){const c=text[i]||';';if(escaped){escaped=false;continue;}if(c==='\\'){escaped=true;continue;}if(quote){if(c===quote)quote='';continue;}if(c==='"'||c==="'"){quote=c;continue;}if(c==='('||c==='['||c==='{')depth++;else if(c===')'||c===']'||c==='}')depth--;else if(c===';'&&depth===0){const d=text.slice(start,i).trim();start=i+1;if(!d)continue;const colon=d.indexOf(':');if(colon<1)throw Error('invalid CSSOM declaration '+d);const p=d.slice(0,colon).trim();if(keep.test(p)&&(relevant||p.startsWith('--')))decls.push(d);}}
    if(decls.length)out+=rule.selectorText+'{'+decls.join(';')+'}\n';
   }else if(rule.cssRules&&['CSSMediaRule','CSSSupportsRule','CSSContainerRule','CSSLayerBlockRule'].includes(rule.constructor.name)){
    const inner=walk(rule.cssRules);if(inner)out+=rule.cssText.split('{',1)[0].trim()+'{\n'+inner+'}\n';
   }
  }return out;
 }
 return walk(sheet.cssRules);
},{source,selected});
const header='/* R2841: parser-first layout declarations extracted in source order from formatx-critical-core-r227.css; source SHA256 '+crypto.createHash('sha256').update(source).digest('hex')+'. Full visual core loads unchanged after FCP. */\n';
fs.writeFileSync(process.argv[3],header+css);console.log(JSON.stringify({sourceBytes:Buffer.byteLength(source),geometryBytes:Buffer.byteLength(header+css),rules:css.split('\n').length,sha256:crypto.createHash('sha256').update(header+css).digest('hex')}));
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exitCode=1;});
