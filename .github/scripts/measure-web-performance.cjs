'use strict';

const { chromium } = require('playwright');
const fs = require('node:fs/promises');
const path = require('node:path');

const url = process.env.FORMATX_TEST_URL || 'http://127.0.0.1:4178/scifi-ui/index.html';
const output = process.env.FORMATX_PERF_FILE || 'artifacts/performance/ci-chromium.json';

(async () => {
  await fs.mkdir(path.dirname(output), { recursive: true });
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  await context.addInitScript(() => {
    try { localStorage.setItem('formatx:intro-seen-v1', '1'); } catch (_) {}
    window.__fxPerf = { lcp: null, cls: 0, longTaskMs: 0, introComplete: null, shifts: [], geometryTimelineR1968c: [], lcpCandidatesR2540: [], phaseMarksR2543: [] };
    try {
      let lastKey='', frames=0;
      const tick = now => {
        frames += 1;
        const read = selector => {
          const el=document.querySelector(selector);
          if(!(el instanceof Element)) return null;
          const r=el.getBoundingClientRect(),s=getComputedStyle(el);
          return {
            x:r.x,y:r.y,w:r.width,h:r.height,
            transform:s.transform,scale:s.scale,zoom:s.zoom,
            width:s.width,height:s.height,minWidth:s.minWidth,minHeight:s.minHeight,
            position:s.position,top:s.top,right:s.right,bottom:s.bottom,left:s.left,
            display:s.display,margin:s.margin,padding:s.padding,
            cls:el.getAttribute('class')||'',inline:el.getAttribute('style')||''
          };
        };
        const row={
          t:performance.now(),
          sound:read('#hero .fx-three-sound'),
          ask:read('#hero .fx-reference-ask'),
          controls:read('#hero .fx-reference-controls-r204'),
          topbar:read('.topbar'),
          hero:read('#hero')
        };
        const key=JSON.stringify(row,(k,v)=>k==='t'?undefined:v);
        if(key!==lastKey && (row.sound||row.controls||row.topbar)){
          window.__fxPerf.geometryTimelineR1968c.push(row);
          lastKey=key;
        }
        if(now<900 && frames<90) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    } catch (_) {}
    try {
      new PerformanceObserver(list => {
        const entries = list.getEntries();
        const last = entries[entries.length - 1];
        if (last) window.__fxPerf.lcp = last.startTime;
        // R2540: preserve candidate identity and browser-reported times.
        // No extra geometry reads, DOM mutations or runtime production probes.
        for(const entry of entries){
          const el=entry.element;
          const selector=el instanceof Element
            ? (el.id?'#'+el.id:el.tagName.toLowerCase()+[...el.classList].slice(0,3).map(c=>'.'+c).join(''))
            : null;
          window.__fxPerf.lcpCandidatesR2540.push({
            startTime:entry.startTime,renderTime:entry.renderTime,loadTime:entry.loadTime,
            size:entry.size,selector,id:entry.id||null,url:entry.url||null
          });
        }
      }).observe({ type: 'largest-contentful-paint', buffered: true });
    } catch (_) {}
    try {
      new PerformanceObserver(list => {
        const selector = node => {
          if (!(node instanceof Element)) return '';
          if (node.id) return '#' + node.id;
          const classes = [...node.classList].slice(0, 3);
          return node.tagName.toLowerCase() + (classes.length ? '.' + classes.join('.') : '');
        };
        for (const entry of list.getEntries()) {
          if (entry.hadRecentInput) continue;
          window.__fxPerf.cls += entry.value;
          const snap = sel => {
            const el = document.querySelector(sel);
            if (!(el instanceof Element)) return null;
            const s = getComputedStyle(el);
            const r = el.getBoundingClientRect();
            return {
              rect:{x:r.x,y:r.y,width:r.width,height:r.height},
              inline:el.getAttribute('style')||'',
              className:el.getAttribute('class')||'',
              display:s.display,position:s.position,
              top:s.top,right:s.right,bottom:s.bottom,left:s.left,
              width:s.width,minWidth:s.minWidth,maxWidth:s.maxWidth,
              height:s.height,minHeight:s.minHeight,maxHeight:s.maxHeight,
              padding:s.padding,margin:s.margin,transform:s.transform,
              boxSizing:s.boxSizing,fontSize:s.fontSize
            };
          };
          window.__fxPerf.shifts.push({
            at: entry.startTime,
            value: entry.value,
            sources: (entry.sources || []).map(source => ({
              selector: selector(source.node),
              previousRect: source.previousRect,
              currentRect: source.currentRect
            })),
            shiftStyleR1968b:{
              sound:snap('#hero .fx-three-sound'),
              ask:snap('#hero .fx-reference-ask'),
              controls:snap('#hero .fx-reference-controls-r204'),
              topbar:snap('.topbar'),
              hero:snap('#hero'),
              heroCopy:snap('#hero .hero-copy')
            }
          });
        }
      }).observe({ type: 'layout-shift', buffered: true });
    } catch (_) {}
    try {
      new PerformanceObserver(list => {
        for (const entry of list.getEntries()) window.__fxPerf.longTaskMs += entry.duration;
      }).observe({ type: 'longtask', buffered: true });
    } catch (_) {}
    document.addEventListener('formatx:introcomplete', () => {
      window.__fxPerf.introComplete = performance.now();
    }, { once: true });
  });

  const page = await context.newPage();
  const started = Date.now();

  const controlSnapshot = async label => page.evaluate(label => {
    const pick = selector => {
      const el = document.querySelector(selector);
      if (!(el instanceof Element)) return null;
      const s = getComputedStyle(el);
      const r = el.getBoundingClientRect();
      return {
        selector,
        rect:{x:r.x,y:r.y,width:r.width,height:r.height},
        inline:el.getAttribute('style')||'',
        className:el.getAttribute('class')||'',
        position:s.position,top:s.top,right:s.right,bottom:s.bottom,left:s.left,
        width:s.width,minWidth:s.minWidth,maxWidth:s.maxWidth,
        height:s.height,minHeight:s.minHeight,maxHeight:s.maxHeight,
        padding:s.padding,display:s.display,transform:s.transform,
        fontSize:s.fontSize,boxSizing:s.boxSizing
      };
    };
    const matched = selector => {
      const el=document.querySelector(selector);
      if(!(el instanceof Element)) return [];
      const out=[];
      const interesting=new Set(['width','height','min-width','min-height','max-width','max-height','position','top','right','bottom','left','inset','transform','scale','margin','padding','display']);
      const walk=(rules,href)=>{for(const rule of Array.from(rules||[])){
        if(rule instanceof CSSMediaRule){
          if(!matchMedia(rule.conditionText).matches) continue;
          walk(rule.cssRules,href); continue;
        }
        if(rule instanceof CSSSupportsRule || rule instanceof CSSLayerBlockRule){walk(rule.cssRules,href);continue;}
        if(!(rule instanceof CSSStyleRule)) continue;
        let ok=false; try{ok=el.matches(rule.selectorText)}catch(_){}
        if(!ok) continue;
        const declarations={};
        for(const name of Array.from(rule.style)){
          if(interesting.has(name)) declarations[name]=rule.style.getPropertyValue(name)+(rule.style.getPropertyPriority(name)?' !important':'');
        }
        if(Object.keys(declarations).length) out.push({href,selector:rule.selectorText,declarations});
      }};
      for(const sheet of Array.from(document.styleSheets)){
        let rules; try{rules=sheet.cssRules}catch(_){continue}
        walk(rules,sheet.href||'inline');
      }
      return out;
    };
    return {
      label,t:performance.now(),
      referenceMode:document.documentElement.dataset.fxReferenceProductionR244||null,
      rootDataset:{...document.documentElement.dataset},
      styleSheets:Array.from(document.styleSheets).map(s=>s.href||'inline'),
      controls:pick('#hero .fx-reference-controls-r204'),
      sound:pick('#hero .fx-three-sound'),
      ask:pick('#hero .fx-reference-ask'),
      heroSpace:pick('#hero .hero-space'),
      topbar:pick('.topbar'),
      matchedRules:{
        controls:matched('#hero .fx-reference-controls-r204'),
        sound:matched('#hero .fx-three-sound'),
        ask:matched('#hero .fx-reference-ask'),
        topbar:matched('.topbar')
      }
    };
  }, label);

  await page.goto(url, { waitUntil: 'domcontentloaded' });
  const controlSnapshotsR1968 = [];
  controlSnapshotsR1968.push(await controlSnapshot('domcontentloaded-immediate'));
  await page.waitForTimeout(20);
  controlSnapshotsR1968.push(await controlSnapshot('plus20ms'));
  await page.waitForTimeout(30);
  controlSnapshotsR1968.push(await controlSnapshot('plus50ms'));
  await page.waitForTimeout(70);
  controlSnapshotsR1968.push(await controlSnapshot('plus120ms'));
  await page.waitForSelector('#hero-title');
  await page.waitForTimeout(2380);

  // R2543: preserve raw full-session metrics, but distinguish startup from
  // scripted interaction, scrolling and viewport changes by actual timestamps.
  await page.evaluate(() => window.__fxPerf.phaseMarksR2543.push({phase:'menu-interaction',at:performance.now()}));
  const interaction = await page.evaluate(async () => {
    const button = document.getElementById('menu-toggle');
    if (!button) return null;
    const before = performance.now();
    button.click();
    await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    const after = performance.now();
    button.click();
    return after - before;
  });

  await page.evaluate(() => window.__fxPerf.phaseMarksR2543.push({phase:'scroll',at:performance.now()}));
  const scrollSample = await page.evaluate(async () => {
    let frames = 0;
    let previous = 0;
    const deltas = [];
    const start = performance.now();
    const duration = 1200;
    return new Promise(resolve => {
      function frame(now) {
        frames += 1;
        if (previous) deltas.push(now - previous);
        previous = now;
        const progress = Math.min(1, (now - start) / duration);
        scrollTo(0, (document.documentElement.scrollHeight - innerHeight) * progress);
        if (progress < 1) requestAnimationFrame(frame);
        else {
          scrollTo(0, 0);
          const ordered = deltas.slice().sort((a,b) => a-b);
          const percentile = p => ordered.length ? ordered[Math.min(ordered.length - 1, Math.floor((ordered.length - 1) * p))] : 0;
          resolve({
            frames,
            durationMs: now - start,
            estimatedFps: frames / ((now - start) / 1000),
            frameDeltaMs: {
              median: percentile(.50),
              p90: percentile(.90),
              p95: percentile(.95),
              p99: percentile(.99),
              max: ordered[ordered.length - 1] || 0,
              over20ms: ordered.filter(v => v > 20).length,
              over25ms: ordered.filter(v => v > 25).length,
              over33ms: ordered.filter(v => v > 33.34).length
            }
          });
        }
      }
      requestAnimationFrame(frame);
    });
  });

  const beforeResize = await page.evaluate(() => ({ width: innerWidth, height: innerHeight, scrollWidth: document.documentElement.scrollWidth }));
  await page.evaluate(() => window.__fxPerf.phaseMarksR2543.push({phase:'viewport-change',at:performance.now()}));
  await page.setViewportSize({ width: 900, height: 1440 });
  await page.waitForTimeout(350);
  const afterResize = await page.evaluate(() => ({ width: innerWidth, height: innerHeight, scrollWidth: document.documentElement.scrollWidth, overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth }));

  const metrics = await page.evaluate(() => {
    const nav = performance.getEntriesByType('navigation')[0];
    const paint = Object.fromEntries(performance.getEntriesByType('paint').map(entry => [entry.name, entry.startTime]));
    const memory = performance.memory ? {
      usedJSHeapSize: performance.memory.usedJSHeapSize,
      totalJSHeapSize: performance.memory.totalJSHeapSize,
      jsHeapSizeLimit: performance.memory.jsHeapSizeLimit
    } : null;
    return {
      navigation: nav ? {
        domContentLoaded: nav.domContentLoadedEventEnd,
        loadEventEnd: nav.loadEventEnd,
        responseEnd: nav.responseEnd,
        transferSize: nav.transferSize
      } : null,
      firstContentfulPaint: paint['first-contentful-paint'] ?? null,
      largestContentfulPaint: window.__fxPerf.lcp,
      lcpCandidatesR2540: window.__fxPerf.lcpCandidatesR2540,
      lcpPhaseDiagnosticsR2543: (() => {
        const marks=window.__fxPerf.phaseMarksR2543;
        const candidates=window.__fxPerf.lcpCandidatesR2540.map(candidate=>{
          let phase='startup';
          for(const mark of marks)if(candidate.startTime>=mark.at)phase=mark.phase;
          return {...candidate,phase};
        });
        const startup=candidates.filter(candidate=>candidate.phase==='startup');
        return {marks,candidates,startupLast:startup.at(-1)?.startTime??null,
          note:'Fixed initial viewport until menu interaction; raw full-session LCP is retained separately.'};
      })(),
      cumulativeLayoutShift: window.__fxPerf.cls,
      layoutShifts: window.__fxPerf.shifts,
      totalLongTaskMs: window.__fxPerf.longTaskMs,
      introComplete: window.__fxPerf.introComplete,
      renderer: document.documentElement.dataset.fxRenderer || null,
      mobileCoreState: document.documentElement.dataset.fxMobileCore || null,
      magBootDiagnosticsR2545: (() => {
        const d=document.documentElement.dataset;
        const keys=['fxMagShaderSubmitMsR2516','fxMagShaderReadyMsR2516','fxMagGeometryBuildMsR2516','fxMagGeometryHandoffMsR2526','fxMagGeometryCpuMsR2523','fxMagGeometryMaxSliceMsR2525','fxMagGeometrySliceCountR2525','fxMagBufferSetupMsR2516','fxMagFirstDrawSubmitMsR2516'];
        const timings=Object.fromEntries(keys.map(key=>{const value=d[key];return [key,value!==undefined&&value.trim()!==''&&Number.isFinite(Number(value))?Number(value):null];}));
        return {state:d.fxCrystalOrganismR326||null,shaderState:d.fxCoreShaderCompileR600||null,rendererClass:d.fxCoreRendererClassR1541||null,timings,note:'Existing production boot telemetry; null means unavailable, timings have different phase origins.'};
      })(),
      magBootTimelineR2548: performance.getEntriesByType('measure').filter(entry=>entry.name.startsWith('fx-mag-boot-r2548:')).map(entry=>({name:entry.name,startMs:entry.startTime,durationMs:entry.duration})),
      contentVisible: Boolean(document.querySelector('#hero-title')?.getClientRects().length),
      geometryTimelineR1968c: window.__fxPerf.geometryTimelineR1968c,
      memory,
      styleOrigins: (() => {
        const targets = {
          sound: document.querySelector('#hero .fx-three-sound'),
          ask: document.querySelector('#hero .fx-reference-ask'),
          controls: document.querySelector('#hero .fx-reference-controls-r204'),
          topbar: document.querySelector('.topbar')
        };
        const interesting = new Set(['width','height','min-width','min-height','max-width','max-height','position','top','right','bottom','left','inset','transform','scale','margin','padding','display']);
        const collect = element => {
          if (!(element instanceof Element)) return null;
          const computed = getComputedStyle(element);
          const matches = [];
          for (const sheet of Array.from(document.styleSheets)) {
            let rules;
            try { rules = sheet.cssRules; } catch (_) { continue; }
            const walk = list => {
              for (const rule of Array.from(list || [])) {
                if (rule instanceof CSSMediaRule || rule instanceof CSSSupportsRule || rule instanceof CSSLayerBlockRule) {
                  if (rule instanceof CSSMediaRule && !matchMedia(rule.conditionText).matches) continue;
                  walk(rule.cssRules);
                  continue;
                }
                if (!(rule instanceof CSSStyleRule)) continue;
                let matched = false;
                try { matched = element.matches(rule.selectorText); } catch (_) {}
                if (!matched) continue;
                const declarations = {};
                for (const name of Array.from(rule.style)) {
                  if (interesting.has(name)) declarations[name] = rule.style.getPropertyValue(name) + (rule.style.getPropertyPriority(name) ? ' !important' : '');
                }
                if (Object.keys(declarations).length) {
                  matches.push({
                    href: sheet.href || 'inline',
                    selector: rule.selectorText,
                    declarations
                  });
                }
              }
            };
            walk(rules);
          }
          return {
            rect: element.getBoundingClientRect().toJSON(),
            computed: Object.fromEntries(Array.from(interesting).map(name => [name, computed.getPropertyValue(name)])),
            inlineStyle: element.getAttribute('style') || '',
            className: element.className,
            matches
          };
        };
        return Object.fromEntries(Object.entries(targets).map(([key,element]) => [key, collect(element)]));
      })()
    };
  });

  metrics.controlSnapshotsR1968 = controlSnapshotsR1968;

  const second = await context.newPage();
  await second.goto('about:blank');
  const restoreStart = Date.now();
  await page.bringToFront();
  await page.waitForTimeout(50);
  const backgroundRestoreMs = Date.now() - restoreStart;
  await second.close();

  const report = {
    schema_version: 1,
    environment: 'GitHub Actions Chromium or equivalent local CI; not physical-device evidence',
    measured_at: new Date().toISOString(),
    url,
    wall_clock_ms: Date.now() - started,
    metrics,
    interaction_response_ms: interaction,
    scroll_sample: scrollSample,
    viewport_change: { before: beforeResize, after: afterResize },
    background_restore_ms: backgroundRestoreMs,
    interpretation: 'Raw CI measurement only. Do not present as phone, customer or production performance without a matching environment record.'
  };

  await fs.writeFile(output, JSON.stringify(report, null, 2) + '\n');
  console.log(JSON.stringify(report, null, 2));
  await context.close();
  await browser.close();
})().catch(error => {
  console.error(error.stack || error);
  process.exit(1);
});
