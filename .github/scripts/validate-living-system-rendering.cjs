'use strict';

const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '../..');
const read = relative => fs.readFileSync(path.join(root, relative), 'utf8');
const fail = message => { throw new Error(message); };
const requireToken = (source, token, message) => { if (!source.includes(token)) fail(message || `Missing token: ${token}`); };
const forbid = (source, token, message) => { if (source.includes(token)) fail(message || `Forbidden token: ${token}`); };

const living = read('docs/scifi-ui/scripts/formatx-living-system-rendering-v1.js');
const bridge = read('docs/scifi-ui/scripts/formatx-living-telemetry-visual-bridge-v1.js');
const interaction = read('docs/scifi-ui/scripts/formatx-core-direct-interaction.js');
const bootstrap = read('docs/scifi-ui/scripts/formatx-core-real3d-v20.js');
const css = read('docs/scifi-ui/styles/formatx-living-system-rendering-v1.css');
const home = read('docs/scifi-ui/index.html');

for (const token of [
  "navigator.hardwareConcurrency",
  "navigator.deviceMemory",
  "navigator.connection",
  "requestAnimationFrame(sampleFrame)",
  "sampleCount < 12",
  "fxLivingFrameSampleR2535",
  "event-driven-isolated-real-frame-sample",
  "formatx:organismsemanticstate",
  "formatx:organismstatechange",
  "formatx:organismcoreactivate",
  "formatx:corecommand",
  "deviceorientation",
  "formatx-core-awakening-v1",
  "sessionStorage.setItem(AWAKEN_KEY",
  "source: 'browser-runtime'",
  "renderPressure"
]) requireToken(living, token, `Living System Rendering contract missing: ${token}`);

for (const token of [
  "A mag érzékel. A gerinc döntési utat épít.",
  "Hat specializált szerv. Egyetlen élő rendszer."
]) requireToken(living, token, `Copy guard missing: ${token}`);

for (const token of [
  'A hivatalos teljes kiadások és kiadási információk',
  'Official full releases and release information'
]) requireToken(home, token, `Canonical release copy missing: ${token}`);

for (const forbidden of [
  'preventDefault(',
  'scrollTo(',
  'scrollIntoView(',
  'cloneNode(',
  '.getContext(',
  'CPU load',
  'cpuLoad'
]) forbid(living, forbidden, `Living System Rendering must not own scrolling/WebGL or fake CPU telemetry: ${forbidden}`);

requireToken(interaction, 'formatx-living-system-rendering-v1.js', 'Core interaction does not boot Living System Rendering');
requireToken(interaction, 'formatx-living-telemetry-visual-bridge-v1.js', 'Core interaction does not boot telemetry visual bridge');
requireToken(bootstrap, 'direct-interaction-r4-root-integrity', 'Core bootstrap cache revision is stale');

for (const token of [
  '.fx-living-system-layer',
  'pointer-events: none',
  'data-fx-core-awakening="running"',
  '@media (max-width: 900px), (pointer: coarse)',
  '@media (prefers-reduced-motion: reduce)',
  '--fx-system-ring-glow'
]) requireToken(css, token, `Living visual contract missing: ${token}`);

forbid(css, '* var(', 'Do not depend on CSS multiplication for the mobile production path');
forbid(css, 'scroll-snap-type', 'Award layer must not alter scroll snap policy');
forbid(css, 'scroll-behavior', 'Award layer must not own scroll behavior');

for (const token of [
  '--fx-system-cyan-alpha',
  '--fx-system-blur',
  '--fx-system-ring-glow',
  'formatx:systemstate'
]) requireToken(bridge, token, `Telemetry visual bridge missing: ${token}`);

const sampleStart=living.indexOf('  function sampleFrame(');
const sampleEnd=living.indexOf('  function corePulse(',sampleStart);
if(sampleStart<0||sampleEnd<=sampleStart)fail('Bounded frame sampler is not extractable');
const frames=[],sampleState={fps:0,frameMs:0,renderPressure:0},sampleData={};
let clock=0;
const sampler=new Function('document','performance','requestAnimationFrame','state','clamp','setData','scheduleState','notify',
  'let sampleRaf=0,sampleStartedAt=-1,sampleLastAt=0,sampleTotalMs=0,sampleCount=0,lastSampleRequestedAt=-Infinity;'+
  living.slice(sampleStart,sampleEnd)+'return {requestFrameSample};')(
    {hidden:false},{now:()=>clock},callback=>{frames.push(callback);return frames.length;},sampleState,
    (value,min,max)=>Math.max(min,Math.min(max,value)),(name,value)=>{sampleData[name]=String(value);},
    ()=>{throw new Error('cadence sample must not schedule global state');},()=>{throw new Error('cadence sample must not notify global visual state');});
sampler.requestFrameSample(true);
for(let index=0;frames.length&&index<30;index+=1){clock=index*16.7;frames.shift()(clock);}
if(frames.length)fail('Bounded frame sampler left a permanent RAF loop');
if(!(sampleState.fps>59&&sampleState.fps<61))fail('Bounded frame sampler did not measure 60 Hz cadence');
if(sampleData.fxLivingFrameSampleR2535!=='12-frames-bounded-after-core-ready')fail('Bounded frame sample count is wrong');
if(sampleData.fxLivingFps!=='60'||sampleData.fxLivingFrameMs!=='16.7'||sampleData.fxLivingRenderPressure!=='0.001')fail('Measured cadence was not published without global visual-state work');

const initStart=living.indexOf('  function init()');
const coreReady=living.indexOf("addEventListener('formatx:core3dready'",initStart);
const visibility=living.indexOf("document.addEventListener('visibilitychange'",coreReady);
const pageShow=living.indexOf("addEventListener('pageshow'",visibility);
const initPrefix=living.slice(initStart,coreReady);
const pageShowBlock=living.slice(pageShow,living.indexOf("setData('fxLivingSystemRenderingState'",pageShow));
if(initPrefix.includes('requestFrameSample('))fail('Cadence sampling must not compete with startup');
if(pageShowBlock.includes('requestFrameSample('))fail('Cadence sampling must not compete with pageshow recovery');
if(!living.slice(coreReady,visibility).includes('requestFrameSample(true)'))fail('Core-ready cadence sample is missing');

console.log('Living System Rendering validation passed.');
